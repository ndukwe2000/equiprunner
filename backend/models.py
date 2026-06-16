from datetime import datetime, timezone
from typing import Optional, List
from pydantic import BaseModel, EmailStr, Field, ConfigDict
import uuid


def new_id() -> str:
    return str(uuid.uuid4())


def utcnow() -> datetime:
    return datetime.now(timezone.utc)


# ---------- Catalog ----------
class Category(BaseModel):
    model_config = ConfigDict(populate_by_name=True)
    id: str
    name: str
    img: str


class Store(BaseModel):
    model_config = ConfigDict(populate_by_name=True)
    id: str
    name: str
    color: str
    deliveryTime: str
    deliveryFee: float
    minOrder: float
    rating: float
    reviews: str
    tags: List[str]
    badge: str


class Product(BaseModel):
    model_config = ConfigDict(populate_by_name=True)
    id: str
    storeId: str
    categoryId: str
    name: str
    price: float
    unit: str
    img: str
    oldPrice: Optional[float] = None
    badge: Optional[str] = None


# ---------- Auth ----------
class UserRegister(BaseModel):
    email: EmailStr
    password: str = Field(min_length=6, max_length=128)
    name: str = Field(min_length=1, max_length=80)


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserOut(BaseModel):
    id: str
    email: EmailStr
    name: str
    createdAt: datetime


class AuthResponse(BaseModel):
    token: str
    user: UserOut


# ---------- Cart ----------
class CartItemIn(BaseModel):
    productId: str
    qty: int = Field(ge=1, le=999)


class CartItemPatch(BaseModel):
    qty: int = Field(ge=0, le=999)


class CartLine(BaseModel):
    productId: str
    qty: int
    name: str
    price: float
    unit: str
    img: str
    storeId: str
    oldPrice: Optional[float] = None
    badge: Optional[str] = None


class CartSummary(BaseModel):
    subtotal: float
    count: int
    deliveryFee: float
    serviceFee: float
    tax: float
    total: float


class CartResponse(BaseModel):
    items: List[CartLine]
    summary: CartSummary


# ---------- Orders ----------
class Address(BaseModel):
    line1: str = '123 Construction Way'
    line2: Optional[str] = None
    city: str = 'San Francisco'
    state: str = 'CA'
    zip: str = '94103'


class OrderCreate(BaseModel):
    tip: float = Field(ge=0, le=999)
    deliveryOption: str = 'standard'  # priority|standard|schedule
    address: Optional[Address] = None


class OrderItem(BaseModel):
    productId: str
    qty: int
    name: str
    price: float
    unit: str
    img: str
    storeId: str


class Order(BaseModel):
    id: str
    userId: str
    items: List[OrderItem]
    subtotal: float
    deliveryFee: float
    serviceFee: float
    tax: float
    tip: float
    total: float
    deliveryOption: str
    address: Address
    status: str = 'placed'
    createdAt: datetime
