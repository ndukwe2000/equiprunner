from typing import List
from fastapi import APIRouter, Depends, HTTPException
from models import CartItemIn, CartItemPatch, CartResponse, CartLine, CartSummary, utcnow
from auth import get_current_user_id
from db import get_db

router = APIRouter(prefix="/cart", tags=["cart"])


async def _ensure_cart(db, user_id: str) -> dict:
    doc = await db.carts.find_one({"userId": user_id})
    if not doc:
        doc = {"userId": user_id, "items": [], "updatedAt": utcnow()}
        await db.carts.insert_one(doc)
    return doc


async def _hydrate(db, cart_doc) -> CartResponse:
    items = cart_doc.get("items", [])
    product_ids = [i["productId"] for i in items]
    products: List[dict] = []
    if product_ids:
        products = await db.products.find({"id": {"$in": product_ids}}, {"_id": 0}).to_list(length=len(product_ids))
    pmap = {p["id"]: p for p in products}
    lines: List[CartLine] = []
    subtotal = 0.0
    count = 0
    for it in items:
        p = pmap.get(it["productId"])
        if not p:
            continue  # silently drop missing products
        qty = int(it["qty"])
        count += qty
        subtotal += p["price"] * qty
        lines.append(CartLine(
            productId=p["id"], qty=qty, name=p["name"], price=p["price"], unit=p["unit"],
            img=p["img"], storeId=p["storeId"], oldPrice=p.get("oldPrice"), badge=p.get("badge"),
        ))
    subtotal = round(subtotal, 2)
    delivery_fee = 0.0 if (subtotal >= 45 or subtotal == 0) else 3.99
    service_fee = round(subtotal * 0.05, 2)
    tax = round(subtotal * 0.0875, 2)
    total = round(subtotal + delivery_fee + service_fee + tax, 2)
    summary = CartSummary(subtotal=subtotal, count=count, deliveryFee=delivery_fee,
                          serviceFee=service_fee, tax=tax, total=total)
    return CartResponse(items=lines, summary=summary)


@router.get("", response_model=CartResponse)
async def get_cart(user_id: str = Depends(get_current_user_id)):
    db = get_db()
    cart = await _ensure_cart(db, user_id)
    return await _hydrate(db, cart)


@router.post("/items", response_model=CartResponse)
async def add_item(body: CartItemIn, user_id: str = Depends(get_current_user_id)):
    db = get_db()
    product = await db.products.find_one({"id": body.productId}, {"_id": 0, "id": 1})
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    cart = await _ensure_cart(db, user_id)
    items = cart.get("items", [])
    found = False
    for it in items:
        if it["productId"] == body.productId:
            it["qty"] = int(it["qty"]) + body.qty
            found = True
            break
    if not found:
        items.append({"productId": body.productId, "qty": body.qty})
    await db.carts.update_one({"userId": user_id}, {"$set": {"items": items, "updatedAt": utcnow()}})
    return await _hydrate(db, {"items": items})


@router.patch("/items/{product_id}", response_model=CartResponse)
async def update_item(product_id: str, body: CartItemPatch, user_id: str = Depends(get_current_user_id)):
    db = get_db()
    cart = await _ensure_cart(db, user_id)
    items = cart.get("items", [])
    if body.qty <= 0:
        items = [it for it in items if it["productId"] != product_id]
    else:
        updated = False
        for it in items:
            if it["productId"] == product_id:
                it["qty"] = body.qty
                updated = True
                break
        if not updated:
            items.append({"productId": product_id, "qty": body.qty})
    await db.carts.update_one({"userId": user_id}, {"$set": {"items": items, "updatedAt": utcnow()}})
    return await _hydrate(db, {"items": items})


@router.delete("/items/{product_id}", response_model=CartResponse)
async def remove_item(product_id: str, user_id: str = Depends(get_current_user_id)):
    db = get_db()
    cart = await _ensure_cart(db, user_id)
    items = [it for it in cart.get("items", []) if it["productId"] != product_id]
    await db.carts.update_one({"userId": user_id}, {"$set": {"items": items, "updatedAt": utcnow()}})
    return await _hydrate(db, {"items": items})


@router.delete("", response_model=CartResponse)
async def clear_cart(user_id: str = Depends(get_current_user_id)):
    db = get_db()
    await db.carts.update_one(
        {"userId": user_id},
        {"$set": {"items": [], "updatedAt": utcnow()}},
        upsert=True,
    )
    return await _hydrate(db, {"items": []})
