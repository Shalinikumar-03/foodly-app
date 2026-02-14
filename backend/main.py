from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="Foodly API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "Welcome to Foodly API"}

@app.get("/restaurants")
async def get_restaurants():
    # Placeholder for Supabase integration
    return [
        {
            "id": 1,
            "name": "Pizza Haven",
            "rating": 4.5,
            "cuisine": "Italian, Fast Food",
            "delivery_time": "25-30 min",
            "price_for_two": 500,
            "image": "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop",
            "is_veg": True
        },
        {
            "id": 2,
            "name": "Burger King",
            "rating": 4.2,
            "cuisine": "American, Burgers",
            "delivery_time": "20-25 min",
            "price_for_two": 400,
            "image": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1998&auto=format&fit=crop",
            "is_veg": False
        }
    ]

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
