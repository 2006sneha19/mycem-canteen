from typing import List, Optional
from datetime import datetime
from pydantic import BaseModel, ConfigDict
from enum import Enum

# ============================================
# MENU ITEM SCHEMAS
# ============================================

class MenuItemBase(BaseModel):
    name: str
    description: Optional[str] = None
    category: str
    price: int
    image: Optional[str] = None
    available: bool = True


class MenuItemCreate(MenuItemBase):
    pass


class MenuItemUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    category: Optional[str] = None
    price: Optional[int] = None
    image: Optional[str] = None
    available: Optional[bool] = None


class MenuItem(MenuItemBase):
    id: int
    model_config = ConfigDict(from_attributes=True)


# ============================================
# ORDER ITEM SCHEMAS
# ============================================

class OrderItemBase(BaseModel):
    item_id: int
    quantity: int


class OrderItem(BaseModel):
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
    student_name: str
    pickup_time: Optional[str] = None
    user_phone: str
    items: List[OrderItemBase]


class OrderStatus(str, Enum):
    pending = "pending"
    preparing = "preparing"
    ready = "ready"
    completed = "completed"


class Order(BaseModel):
    id: int
    student_name: str
    pickup_time: Optional[str] = None
    status: OrderStatus
    items: List[OrderItem] = []
    created_at: Optional[datetime] = None

    model_config = ConfigDict(use_enum_values=True, from_attributes=True)