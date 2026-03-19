from pydantic import BaseModel, EmailStr
from typing import List, Optional
from datetime import datetime

# --- User Schemas ---
class UserCreate(BaseModel):
    email: EmailStr
    password: str
    is_business_owner: bool = False

class UserResponse(BaseModel):
    id: int
    email: EmailStr
    is_business_owner: bool

    class Config:
        orm_mode = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

# --- Service Schemas ---
class ServiceBase(BaseModel):
    name: str
    price: float
    description: Optional[str] = None

class ServiceCreate(ServiceBase):
    pass

class ServiceResponse(ServiceBase):
    id: int
    business_id: int

    class Config:
        orm_mode = True

# --- Portfolio Image ---
class PortfolioImageCreate(BaseModel):
    image_url: str

class PortfolioImageResponse(BaseModel):
    id: int
    image_url: str
    business_id: int

    class Config:
        orm_mode = True

# --- Review Schemas ---
class ReviewCreate(BaseModel):
    rating: int  # Ensure 1 to 5 validation in endpoint
    text: str

class ReviewResponse(ReviewCreate):
    id: int
    customer_id: int
    business_id: int
    created_at: datetime

    class Config:
        orm_mode = True

# --- Business Schemas ---
class BusinessBase(BaseModel):
    name: str
    category: str
    location: str
    phone: str
    description: str
    working_hours: str

class BusinessCreate(BusinessBase):
    pass

class BusinessUpdate(BaseModel):
    name: Optional[str] = None
    category: Optional[str] = None
    location: Optional[str] = None
    phone: Optional[str] = None
    description: Optional[str] = None
    working_hours: Optional[str] = None

class BusinessResponse(BusinessBase):
    id: int
    owner_id: int
    services: List[ServiceResponse] = []
    portfolio_images: List[PortfolioImageResponse] = []
    reviews: List[ReviewResponse] = []
    average_rating: Optional[float] = 0.0

    class Config:
        orm_mode = True

# --- Booking Schemas ---
class BookingCreate(BaseModel):
    business_id: int
    service_id: Optional[int] = None
    appointment_time: datetime

class BookingResponse(BaseModel):
    id: int
    customer_id: int
    business_id: int
    service_id: Optional[int]
    appointment_time: datetime
    status: str
    created_at: datetime
    customer: Optional[UserResponse] = None
    business: Optional[BusinessResponse] = None

    class Config:
        orm_mode = True
