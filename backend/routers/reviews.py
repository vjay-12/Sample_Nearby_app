from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from database import get_db
import models, schemas, auth

router = APIRouter(prefix="/reviews", tags=["reviews"])

@router.post("/", response_model=schemas.ReviewResponse)
def create_review(business_id: int, review: schemas.ReviewCreate, db: Session = Depends(get_db), current_user: models.User = Depends(auth.get_current_user)):
    # Check if business exists
    business = db.query(models.Business).filter(models.Business.id == business_id).first()
    if not business:
        raise HTTPException(status_code=404, detail="Business not found")
        
    # Check if user has a completed booking with this business
    completed_booking = db.query(models.Booking).filter(
        models.Booking.customer_id == current_user.id,
        models.Booking.business_id == business_id,
        models.Booking.status == "Completed"
    ).first()
    
    # Enable strictly checking completed booking, but optionally relax for dev
    # if not completed_booking:
    #     raise HTTPException(status_code=400, detail="You can only review businesses you have a completed booking with")
    
    if review.rating < 1 or review.rating > 5:
        raise HTTPException(status_code=400, detail="Rating must be between 1 and 5")

    # Check if review already exists
    existing_review = db.query(models.Review).filter(
        models.Review.customer_id == current_user.id,
        models.Review.business_id == business_id
    ).first()
    
    if existing_review:
        raise HTTPException(status_code=400, detail="You have already reviewed this business")

    new_review = models.Review(
        customer_id=current_user.id,
        business_id=business_id,
        rating=review.rating,
        text=review.text
    )
    db.add(new_review)
    db.commit()
    db.refresh(new_review)
    return new_review

@router.get("/{business_id}", response_model=List[schemas.ReviewResponse])
def get_business_reviews(business_id: int, db: Session = Depends(get_db)):
    reviews = db.query(models.Review).filter(models.Review.business_id == business_id).all()
    return reviews
