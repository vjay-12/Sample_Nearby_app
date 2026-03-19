from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional
from database import get_db
import models, schemas, auth

router = APIRouter(prefix="/businesses", tags=["businesses"])

@router.get("/", response_model=List[schemas.BusinessResponse])
def get_businesses(category: Optional[str] = None, location: Optional[str] = None, db: Session = Depends(get_db)):
    query = db.query(models.Business)
    if category:
        query = query.filter(models.Business.category.ilike(f"%{category}%"))
    if location:
        query = query.filter(models.Business.location.ilike(f"%{location}%"))
    businesses = query.all()
    
    # Calculate average rating for each business
    for biz in businesses:
        if biz.reviews:
            biz.average_rating = sum(r.rating for r in biz.reviews) / len(biz.reviews)
        else:
            biz.average_rating = 0.0
            
    return businesses

@router.get("/{business_id}", response_model=schemas.BusinessResponse)
def get_business(business_id: int, db: Session = Depends(get_db)):
    business = db.query(models.Business).filter(models.Business.id == business_id).first()
    if not business:
        raise HTTPException(status_code=404, detail="Business not found")
        
    if business.reviews:
        business.average_rating = sum(r.rating for r in business.reviews) / len(business.reviews)
    else:
        business.average_rating = 0.0
        
    return business

@router.post("/", response_model=schemas.BusinessResponse)
def create_business(business: schemas.BusinessCreate, db: Session = Depends(get_db), current_user: models.User = Depends(auth.get_current_user)):
    if not current_user.is_business_owner:
        raise HTTPException(status_code=403, detail="Only business owners can list businesses")
        
    new_biz = models.Business(**business.dict(), owner_id=current_user.id)
    db.add(new_biz)
    db.commit()
    db.refresh(new_biz)
    new_biz.average_rating = 0.0
    return new_biz

@router.put("/{business_id}", response_model=schemas.BusinessResponse)
def update_business(business_id: int, business_update: schemas.BusinessUpdate, db: Session = Depends(get_db), current_user: models.User = Depends(auth.get_current_user)):
    business = db.query(models.Business).filter(models.Business.id == business_id).first()
    if not business:
        raise HTTPException(status_code=404, detail="Business not found")
    
    if business.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to update this business")
        
    update_data = business_update.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(business, key, value)
        
    db.commit()
    db.refresh(business)
    
    if business.reviews:
        business.average_rating = sum(r.rating for r in business.reviews) / len(business.reviews)
    else:
        business.average_rating = 0.0
        
    return business

@router.post("/{business_id}/services", response_model=schemas.ServiceResponse)
def add_service(business_id: int, service: schemas.ServiceCreate, db: Session = Depends(get_db), current_user: models.User = Depends(auth.get_current_user)):
    business = db.query(models.Business).filter(models.Business.id == business_id).first()
    if not business or business.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")
        
    new_service = models.Service(**service.dict(), business_id=business_id)
    db.add(new_service)
    db.commit()
    db.refresh(new_service)
    return new_service

@router.post("/{business_id}/portfolio", response_model=schemas.PortfolioImageResponse)
def add_portfolio_image(business_id: int, image: schemas.PortfolioImageCreate, db: Session = Depends(get_db), current_user: models.User = Depends(auth.get_current_user)):
    business = db.query(models.Business).filter(models.Business.id == business_id).first()
    if not business or business.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")
        
    new_img = models.PortfolioImage(**image.dict(), business_id=business_id)
    db.add(new_img)
    db.commit()
    db.refresh(new_img)
    return new_img
