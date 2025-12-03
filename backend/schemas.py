"""
Pydantic Schemas for Smart Canteen System.

These schemas define the structure of request/response data for the API.
They provide validation and serialization for FastAPI endpoints.
"""

from typing import List, Optional
from datetime import datetime
from pydantic import BaseModel, ConfigDict
from enum import Enum


# ============================================
# MENU ITEM SCHEMAS
# ============================================

class MenuItemBase(BaseModel):
    """Base schema with common MenuItem fields."""
    name: str
    description: Optional[str] = None
    category: str
    price: int
    image: Optional[str] = None
    available: bool = True


class MenuItemCreate(MenuItemBase):
    """Schema for creating a new MenuItem."""
    pass


class MenuItemUpdate(BaseModel):
    """Schema for updating a MenuItem. All fields optional."""
    name: Optional[str] = None
    description: Optional[str] = None
    category: Optional[str] = None
    price: Optional[int] = None
    image: Optional[str] = None
    available: Optional[bool] = None


class MenuItem(MenuItemBase):
    """Schema for MenuItem response with ID."""
    id: int
    
    model_config = ConfigDict(from_attributes=True)


# ============================================
# ORDER ITEM SCHEMAS
# ============================================

class OrderItemBase(BaseModel):
    """Base schema for order items in create request."""
    item_id: int
    quantity: int


class OrderItem(BaseModel):
    """Schema for order item in response, includes menu item details."""
    id: int
    order_id: int
    item_id: int
    quantity: int
    menu_item: Optional[MenuItem] = None
    
    model_config = ConfigDict(from_attributes=True)


# ============================================
# ORDER SCHEMAS
# ============================================

class OrderCreate(BaseModel):
    """
    Schema for creating a new order.
    Student provides their name, optional pickup time, and list of items.
    """
    student_name: str
    pickup_time: Optional[str] = None
    items: List[OrderItemBase]


class OrderStatus(str, Enum):
    pending = "pending"
    preparing = "preparing"
    ready = "ready"
    completed = "completed"

class Order(BaseModel):
    """Schema for Order response with nested items."""
    id: int
    student_name: str
    pickup_time: Optional[str] = None
    status: OrderStatus
    items: List[OrderItem] = []
    created_at: Optional[datetime] = None
    model_config = ConfigDict(use_enum_values=True, from_attributes=True)

