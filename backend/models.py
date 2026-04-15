"""
SQLAlchemy ORM Models for Smart Canteen System.

This file defines the database tables:
- MenuItem: Food items available in the canteen
- Order: Customer orders
- OrderItem: Individual items within an order (junction table)
"""

from sqlalchemy import Column, Integer, String, Boolean, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from database import Base


class MenuItem(Base):
    """
    MenuItem model represents a food item in the canteen menu.
    
    Attributes:
        id: Primary key
        name: Name of the food item
        description: Optional description
        category: Food category (e.g., South Indian, Snacks, Beverages)
        price: Price in rupees
        image: Optional image URL
        available: Whether the item is currently available
    """
    __tablename__ = "menu_items"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    description = Column(String(500), nullable=True)
    category = Column(String(50), nullable=False)
    price = Column(Integer, nullable=False)
    image = Column(String(500), nullable=True)
    available = Column(Boolean, default=True)

    # Relationship to order items
    order_items = relationship("OrderItem", back_populates="menu_item")


class Order(Base):
    """
    Order model represents a customer order.
    
    Attributes:
        id: Primary key (Order ID)
        student_name: Name of the student placing the order
        pickup_time: Optional preferred pickup time
        status: Order status (Pending, Completed, Collected)
        created_at: Timestamp when order was created
        items: Related OrderItems
    """
    __tablename__ = "orders"

    id = Column(Integer, primary_key=True, index=True)
    student_name = Column(String(100), nullable=False)
    pickup_time = Column(String(50), nullable=True)
    user_phone = Column(String)
    status = Column(String(20), default="pending")  # Pending, Completed, Collected
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    # Relationship to order items
    items = relationship("OrderItem", back_populates="order", cascade="all, delete-orphan")


class OrderItem(Base):
    """
    OrderItem model represents an individual item within an order.
    This is a junction table linking Orders to MenuItems with quantity.
    
    Attributes:
        id: Primary key
        order_id: Foreign key to Order
        item_id: Foreign key to MenuItem
        quantity: Number of this item ordered
    """
    __tablename__ = "order_items"

    id = Column(Integer, primary_key=True, index=True)
    order_id = Column(Integer, ForeignKey("orders.id", ondelete="CASCADE"), nullable=False)
    item_id = Column(Integer, ForeignKey("menu_items.id"), nullable=False)
    quantity = Column(Integer, nullable=False, default=1)

    # Relationships
    order = relationship("Order", back_populates="items")
    menu_item = relationship("MenuItem", back_populates="order_items")
