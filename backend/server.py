from fastapi import FastAPI, APIRouter
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
import logging
import os
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

from db import init_db, close_db
from seed_data import seed_if_empty
from routes.auth_routes import router as auth_router
from routes.catalog_routes import router as catalog_router
from routes.cart_routes import router as cart_router
from routes.order_routes import router as order_router

app = FastAPI(title="EquipRunner API", version="1.0.0")

api_router = APIRouter(prefix="/api")


@api_router.get("/")
async def root():
    return {"name": "EquipRunner API", "status": "ok"}


@api_router.get("/health")
async def health():
    return {"status": "healthy"}


api_router.include_router(auth_router)
api_router.include_router(catalog_router)
api_router.include_router(cart_router)
api_router.include_router(order_router)

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)


@app.on_event("startup")
async def on_startup():
    db = init_db()
    result = await seed_if_empty(db)
    if any(result.values()):
        logger.info(f"Seeded DB: {result}")
    else:
        logger.info("DB already seeded, skipping.")
    # Ensure indexes
    await db.users.create_index("email", unique=True)
    await db.products.create_index([("storeId", 1), ("categoryId", 1)])
    await db.carts.create_index("userId", unique=True)
    await db.orders.create_index([("userId", 1), ("createdAt", -1)])


@app.on_event("shutdown")
async def on_shutdown():
    await close_db()
