from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, Base
from routers import auth, businesses, bookings, reviews

Base.metadata.create_all(bind=engine)

app = FastAPI(title="NearBy App API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict to frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(businesses.router)
app.include_router(bookings.router)
app.include_router(reviews.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to the NearBy App API"}
