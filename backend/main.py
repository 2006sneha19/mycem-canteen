"""
Smart Canteen Backend - FastAPI Application
"""

from typing import List
from fastapi import FastAPI, Depends, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import models
import schemas
from database import engine, get_db, SessionLocal
from models import Order
from fastapi.staticfiles import StaticFiles
import os, uuid, shutil
from fastapi import UploadFile, File




# ============================================
# NORMALIZE EXISTING STATUS VALUES IN DB
# ============================================

def normalize_order_status():
    """Convert existing DB statuses like 'Pending' -> 'pending'"""
    db = SessionLocal()
    orders = db.query(Order).all()
    for order in orders:
        if order.status:
            order.status = order.status.lower()
    db.commit()
    db.close()


# Create tables & normalize old data
models.Base.metadata.create_all(bind=engine)
normalize_order_status()
print("✔ Order status normalized in DB")


# ============================================
# FASTAPI APP INITIALIZATION
# ============================================

app = FastAPI(
    title="Smart Canteen API",
    description="Backend API for Smart Digital Canteen System",
    version="1.0.0"
)


# Allow all origins for development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# Serve uploaded images
app.mount(
    "/images",
    StaticFiles(directory="images"),
    name="images",
)


# ============================================
# HEALTH CHECK
# ============================================

@app.get("/health")
def health_check():
    return {"status": "healthy"}
@app.post("/upload-image/")
async def upload_image(file: UploadFile = File(...)):
    # allow only images
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image")

    os.makedirs("images", exist_ok=True)

    # unique filename
    ext = os.path.splitext(file.filename)[1]
    filename = f"{uuid.uuid4().hex}{ext}"
    filepath = os.path.join("images", filename)

    # save file
    with open(filepath, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # we return a relative URL; frontend will turn it into full URL
    return {"url": f"/images/{filename}"}


# ============================================
# MENU ROUTES
# ============================================

@app.get("/menu/", response_model=List[schemas.MenuItem])
def get_menu_items(
    available_only: bool = Query(False, description="Filter only available items"),
    db: Session = Depends(get_db)
):
    query = db.query(models.MenuItem)
    if available_only:
        query = query.filter(models.MenuItem.available == True)
    return query.all()


@app.post("/menu/", response_model=schemas.MenuItem)
def create_menu_item(item: schemas.MenuItemCreate, db: Session = Depends(get_db)):
    db_item = models.MenuItem(**item.model_dump())
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item


@app.put("/menu/{item_id}", response_model=schemas.MenuItem)
def update_menu_item(item_id: int, item: schemas.MenuItemUpdate, db: Session = Depends(get_db)):
    db_item = db.query(models.MenuItem).filter(models.MenuItem.id == item_id).first()
    if not db_item:
        raise HTTPException(status_code=404, detail="Item not found")

    update_data = item.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_item, field, value)

    db.commit()
    db.refresh(db_item)
    return db_item


@app.delete("/menu/{item_id}")
def delete_menu_item(item_id: int, db: Session = Depends(get_db)):
    db_item = db.query(models.MenuItem).filter(models.MenuItem.id == item_id).first()
    if not db_item:
        raise HTTPException(status_code=404, detail="Item not found")

    db.delete(db_item)
    db.commit()
    return {"message": "Item deleted successfully"}


# ============================================
# ORDER ROUTES
# ============================================

@app.get("/orders/", response_model=List[schemas.Order])
def get_orders(db: Session = Depends(get_db)):
    return db.query(models.Order).order_by(models.Order.id.desc()).all()

@app.get("/orders/{order_id}", response_model=schemas.Order)
def get_order(order_id: int, db: Session = Depends(get_db)):
    """
    Get a single order by ID (used by student Track Order page).
    """
    order = db.query(models.Order).filter(models.Order.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    return order


@app.post("/orders/", response_model=schemas.Order)
def create_order(order: schemas.OrderCreate, db: Session = Depends(get_db)):
    db_order = models.Order(
        student_name=order.student_name,
        pickup_time=order.pickup_time,
        status="pending"
    )
    db.add(db_order)
    db.commit()
    db.refresh(db_order)

    for item in order.items:
        menu_item = db.query(models.MenuItem).filter(models.MenuItem.id == item.item_id).first()
        if not menu_item:
            db.delete(db_order)
            db.commit()
            raise HTTPException(status_code=400, detail=f"Item {item.item_id} not found")

        db_order_item = models.OrderItem(
            order_id=db_order.id,
            item_id=item.item_id,
            quantity=item.quantity
        )
        db.add(db_order_item)

    db.commit()
    db.refresh(db_order)
    return db_order


@app.put("/orders/{order_id}", response_model=schemas.Order)
def update_order_status(
    order_id: int,
    status: str = Query(..., description="pending, preparing, ready, completed"),
    db: Session = Depends(get_db)
):
    status = status.lower()
    valid_statuses = ["pending", "preparing", "ready", "completed"]

    if status not in valid_statuses:
        raise HTTPException(400, f"Invalid status: {valid_statuses}")

    db_order = db.query(models.Order).filter(models.Order.id == order_id).first()
    if not db_order:
        raise HTTPException(404, "Order not found")

    db_order.status = status
    db.commit()
    db.refresh(db_order)
    return db_order


@app.delete("/orders/{order_id}")
def delete_order(order_id: int, db: Session = Depends(get_db)):
    db_order = db.query(models.Order).filter(models.Order.id == order_id).first()
    if not db_order:
        raise HTTPException(404, "Order not found")

    db.delete(db_order)
    db.commit()
    return {"message": "Order deleted"}


# ============================================
# SEED DATABASE
# ============================================

@app.post("/seed/")
def seed_database(db: Session = Depends(get_db)):

    if db.query(models.MenuItem).first():
        return {"message": "Database already seeded"}

    sample_items = [
        {"name": "Masala Dosa", "category": "South Indian", "price": 60},
        {"name": "Idli Sambar", "category": "South Indian", "price": 40},
        {"name": "Veg Biryani", "category": "Rice", "price": 90},
        {"name": "Cold Coffee", "category": "Beverages", "price": 50},
    ]

    for data in sample_items:
        db.add(models.MenuItem(**data))

    db.commit()
    return {"message": "Seed done!"}


# ============================================
# MAIN ENTRY POINT
# ============================================

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
