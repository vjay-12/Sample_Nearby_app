from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from database import get_db
import models, schemas, auth
from datetime import datetime

router = APIRouter(prefix="/bookings", tags=["bookings"])

@router.post("/", response_model=schemas.BookingResponse)
def create_booking(booking: schemas.BookingCreate, db: Session = Depends(get_db), current_user: models.User = Depends(auth.get_current_user)):
    # Check if business exists
    business = db.query(models.Business).filter(models.Business.id == booking.business_id).first()
    if not business:
        raise HTTPException(status_code=404, detail="Business not found")
        
    new_booking = models.Booking(
        customer_id=current_user.id,
        business_id=booking.business_id,
        service_id=booking.service_id,
        appointment_time=booking.appointment_time,
        status="Pending"
    )
    db.add(new_booking)
    db.commit()
    db.refresh(new_booking)
    return new_booking

@router.get("/{user_id}", response_model=List[schemas.BookingResponse])
def get_user_bookings(user_id: int, db: Session = Depends(get_db), current_user: models.User = Depends(auth.get_current_user)):
    if current_user.id != user_id and not current_user.is_business_owner:
        raise HTTPException(status_code=403, detail="Not authorized to view these bookings")
        
    # If business owner, they might want to see bookings for their businesses
    if current_user.is_business_owner and current_user.id == user_id:
        # Get all businesses owned by this user
        owned_business_ids = [b.id for b in current_user.businesses]
        bookings = db.query(models.Booking).filter(
            (models.Booking.customer_id == user_id) | 
            (models.Booking.business_id.in_(owned_business_ids))
        ).all()
        return bookings

    # Regular user
    bookings = db.query(models.Booking).filter(models.Booking.customer_id == user_id).all()
    return bookings

@router.put("/{booking_id}/status", response_model=schemas.BookingResponse)
def update_booking_status(booking_id: int, status: str, db: Session = Depends(get_db), current_user: models.User = Depends(auth.get_current_user)):
    # Only business owners can update status
    if not current_user.is_business_owner:
        raise HTTPException(status_code=403, detail="Only business owners can update booking status")
        
    booking = db.query(models.Booking).filter(models.Booking.id == booking_id).first()
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")
        
    if booking.business.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to update this booking")
        
    if status not in ["Pending", "Confirmed", "Completed", "Cancelled"]:
        raise HTTPException(status_code=400, detail="Invalid status")
        
    booking.status = status
    db.commit()
    db.refresh(booking)
    return booking
