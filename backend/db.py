"""Shared MongoDB client/database accessor."""
import os
from motor.motor_asyncio import AsyncIOMotorClient

_client: AsyncIOMotorClient | None = None
_db = None


def init_db():
    global _client, _db
    if _client is None:
        _client = AsyncIOMotorClient(os.environ['MONGO_URL'])
        _db = _client[os.environ['DB_NAME']]
    return _db


def get_db():
    if _db is None:
        return init_db()
    return _db


async def close_db():
    global _client, _db
    if _client is not None:
        _client.close()
        _client = None
        _db = None
