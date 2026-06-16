from typing import Optional, List
from fastapi import APIRouter, HTTPException, Query
from models import Category, Store, Product
from db import get_db

router = APIRouter(tags=["catalog"])


@router.get("/categories", response_model=List[Category])
async def list_categories():
    docs = await get_db().categories.find({}, {"_id": 0}).to_list(length=200)
    return docs


@router.get("/stores", response_model=List[Store])
async def list_stores():
    docs = await get_db().stores.find({}, {"_id": 0}).to_list(length=200)
    return docs


@router.get("/stores/{store_id}", response_model=Store)
async def get_store(store_id: str):
    doc = await get_db().stores.find_one({"id": store_id}, {"_id": 0})
    if not doc:
        raise HTTPException(status_code=404, detail="Store not found")
    return doc


@router.get("/products", response_model=List[Product])
async def list_products(
    storeId: Optional[str] = Query(None),
    categoryId: Optional[str] = Query(None),
    q: Optional[str] = Query(None),
    deals: Optional[bool] = Query(None),
    limit: int = Query(500, ge=1, le=2000),
):
    filt: dict = {}
    if storeId:
        filt["storeId"] = storeId
    if categoryId:
        filt["categoryId"] = categoryId
    if q:
        filt["name"] = {"$regex": q, "$options": "i"}
    if deals:
        filt["oldPrice"] = {"$exists": True, "$ne": None}
    docs = await get_db().products.find(filt, {"_id": 0}).limit(limit).to_list(length=limit)
    return docs


@router.get("/products/{product_id}", response_model=Product)
async def get_product(product_id: str):
    doc = await get_db().products.find_one({"id": product_id}, {"_id": 0})
    if not doc:
        raise HTTPException(status_code=404, detail="Product not found")
    return doc
