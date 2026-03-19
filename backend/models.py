from sqlalchemy import Column, Integer, String, Float, ForeignKey, Text, Boolean, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    is_business_owner = Column(Boolean, default=False)

    businesses = relationship("Business", back_populates="owner")
    bookings = relationship("Booking", back_populates="customer")
    reviews = relationship("Review", back_populates="customer")

class Business(Base):
    __tablename__ = "businesses"

    id = Column(Integer, primary_key=True, index=True)
    owner_id = Column(Integer, ForeignKey("users.id"))
    name = Column(String, index=True)
    category = Column(String, index=True)
    location = Column(String, index=True)
    phone = Column(String)
    description = Column(Text)
    working_hours = Column(String)  # Simple string for MVP, e.g., "9 AM - 5 PM"
    
    owner = relationship("User", back_populates="businesses")
    services = relationship("Service", back_populates="business", cascade="all, delete-orphan")
    portfolio_images = relationship("PortfolioImage", back_populates="business", cascade="all, delete-orphan")
    bookings = relationship("Booking", back_populates="business")
    reviews = relationship("Review", back_populates="business")

class Service(Base):
    __tablename__ = "services"

    id = Column(Integer, primary_key=True, index=True)
    business_id = Column(Integer, ForeignKey("businesses.id"))
    name = Column(String)
    price = Column(Float)
    description = Column(Text, nullable=True)

    business = relationship("Business", back_populates="services")

class PortfolioImage(Base):
    __tablename__ = "portfolio_images"

    id = Column(Integer, primary_key=True, index=True)
    business_id = Column(Integer, ForeignKey("businesses.id"))
    image_url = Column(String)

    business = relationship("Business", back_populates="portfolio_images")

class Booking(Base):
    __tablename__ = "bookings"

    id = Column(Integer, primary_key=True, index=True)
    customer_id = Column(Integer, ForeignKey("users.id"))
    business_id = Column(Integer, ForeignKey("businesses.id"))
    service_id = Column(Integer, ForeignKey("services.id"), nullable=True)
    appointment_time = Column(DateTime)
    status = Column(String, default="Pending") # Pending / Confirmed / Completed
    created_at = Column(DateTime, default=datetime.utcnow)

    customer = relationship("User", back_populates="bookings")
    business = relationship("Business", back_populates="bookings")

class Review(Base):
    __tablename__ = "reviews"

    id = Column(Integer, primary_key=True, index=True)
    customer_id = Column(Integer, ForeignKey("users.id"))
    business_id = Column(Integer, ForeignKey("businesses.id"))
    rating = Column(Integer)  # 1 to 5
    text = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)

    customer = relationship("User", back_populates="reviews")
    business = relationship("Business", back_populates="reviews")
