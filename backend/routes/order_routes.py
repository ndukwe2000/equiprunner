import random
from typing import List
from fastapi import APIRouter, Depends, HTTPException
from models import OrderCreate, Order, OrderItem, Address, new_id, utcnow
from auth import get_current_user_id
from db import get_db

router = APIRouter(prefix="/orders", tags=["orders"])

DELIVERY_OPTIONS = {
    "priority": 4.99,
    "standard": 0.0,
    "schedule": 0.0,
}


def _gen_order_id() -> str:
    return f"ER-{random.randint(1_000_000, 9_999_999)}"


@router.post("", response_model=Order)
async def place_order(body: OrderCreate, user_id: str = Depends(get_current_user_id)):
    db = get_db()
    cart = await db.carts.find_one({"userId": user_id})
    if not cart or not cart.get("items"):
        raise HTTPException(status_code=400, detail="Cart is empty")
    if body.deliveryOption not in DELIVERY_OPTIONS:
        raise HTTPException(status_code=400, detail="Invalid delivery option")

    product_ids = [i["productId"] for i in cart["items"]]
    products = await db.products.find({"id": {"$in": product_ids}}, {"_id": 0}).to_list(length=len(product_ids))
    pmap = {p["id"]: p for p in products}

    items: List[OrderItem] = []
    subtotal = 0.0
    for it in cart["items"]:
        p = pmap.get(it["productId"])
        if not p:
            continue
        qty = int(it["qty"])
        subtotal += p["price"] * qty
        items.append(OrderItem(
            productId=p["id"], qty=qty, name=p["name"], price=p["price"], unit=p["unit"],
            img=p["img"], storeId=p["storeId"],
        ))
    if not items:
        raise HTTPException(status_code=400, detail="No valid products in cart")

    subtotal = round(subtotal, 2)
    delivery_fee = round((0.0 if subtotal >= 45 else 3.99) + DELIVERY_OPTIONS[body.deliveryOption], 2)
    service_fee = round(subtotal * 0.05, 2)
    tax = round(subtotal * 0.0875, 2)
    tip = round(body.tip, 2)
    total = round(subtotal + delivery_fee + service_fee + tax + tip, 2)

    address = body.address or Address()
    order = Order(
        id=_gen_order_id(), userId=user_id, items=items, subtotal=subtotal,
        deliveryFee=delivery_fee, serviceFee=service_fee, tax=tax, tip=tip, total=total,
        deliveryOption=body.deliveryOption, address=address, status="placed", createdAt=utcnow(),
    )

    await db.orders.insert_one(order.model_dump())
    await db.carts.update_one({"userId": user_id}, {"$set": {"items": [], "updatedAt": utcnow()}})
    return order


@router.get("", response_model=List[Order])
async def list_orders(user_id: str = Depends(get_current_user_id)):
    db = get_db()
    docs = await db.orders.find({"userId": user_id}, {"_id": 0}).sort("createdAt", -1).to_list(length=200)
    return docs


@router.get("/{order_id}", response_model=Order)
async def get_order(order_id: str, user_id: str = Depends(get_current_user_id)):
    db = get_db()
    doc = await db.orders.find_one({"id": order_id, "userId": user_id}, {"_id": 0})
    if not doc:
        raise HTTPException(status_code=404, detail="Order not found")
    return doc
