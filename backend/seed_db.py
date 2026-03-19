from database import SessionLocal
import models
import auth
from datetime import datetime

def seed():
    db = SessionLocal()
    
    # Check if businesses exist
    if db.query(models.Business).count() > 0:
        print("Data already exists!")
        return

    # 1. Create a dummy business owner
    owner_email = "owner@example.com"
    owner = db.query(models.User).filter_by(email=owner_email).first()
    if not owner:
        hashed_pw = auth.get_password_hash("password")
        owner = models.User(email=owner_email, hashed_password=hashed_pw, is_business_owner=True)
        db.add(owner)
        db.commit()
        db.refresh(owner)

    # 2. Add Businesses
    b1 = models.Business(
        owner_id=owner.id,
        name="Raja Tailoring Works",
        category="Tailor",
        location="Sivakasi, Tamil Nadu",
        phone="9876543210",
        description="Expert tailoring for all occasions. Specializing in traditional and modern garments with perfect fit.",
        working_hours="Mon-Sat - 09:00-20:00"
    )
    b2 = models.Business(
        owner_id=owner.id,
        name="Velmurugan Electricals",
        category="Electrician",
        location="Sivakasi, Tamil Nadu",
        phone="9876543211",
        description="Licensed electrician for residential and commercial wiring, repairs, and appliance maintenance.",
        working_hours="Mon-Sun - 08:00-21:00"
    )
    b3 = models.Business(
        owner_id=owner.id,
        name="Karthik Wood Works",
        category="Carpenter",
        location="Sivakasi, Tamil Nadu",
        phone="9876543212",
        description="Custom furniture and woodwork. Doors, windows, beds, wardrobes, and modular kitchen experts.",
        working_hours="Mon-Sat - 09:00-18:00"
    )
    
    db.add_all([b1, b2, b3])
    db.commit()
    db.refresh(b1)
    db.refresh(b2)
    db.refresh(b3)

    # Add images
    img1 = models.PortfolioImage(business_id=b1.id, image_url="https://images.unsplash.com/photo-1551221124-706599b50304?auto=format&fit=crop&q=80&w=800")
    img2 = models.PortfolioImage(business_id=b2.id, image_url="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800")
    img3 = models.PortfolioImage(business_id=b3.id, image_url="https://images.unsplash.com/photo-1622372738946-62e02505feb3?auto=format&fit=crop&q=80&w=800")
    
    db.add_all([img1, img2, img3])
    db.commit()
    
    # Add dummy reviews to fake the ratings calculation
    customer = models.User(email="customer@example.com", hashed_password=auth.get_password_hash("password"), is_business_owner=False)
    db.add(customer)
    db.commit()
    db.refresh(customer)
    
    reviews = [
        models.Review(customer_id=customer.id, business_id=b1.id, rating=5, text="Excellent work!"),
        models.Review(customer_id=customer.id, business_id=b1.id, rating=5, text="Perfect fit."),
        models.Review(customer_id=customer.id, business_id=b2.id, rating=5, text="Very professional."),
        models.Review(customer_id=customer.id, business_id=b3.id, rating=5, text="Beautiful woodwork.")
    ]
    db.add_all(reviews)
    db.commit()

    print("DB Seeded successfully!")

if __name__ == "__main__":
    seed()
