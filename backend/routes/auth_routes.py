from fastapi import APIRouter, HTTPException, Depends
from models import UserRegister, UserLogin, UserOut, AuthResponse, new_id, utcnow
from auth import hash_password, verify_password, create_token, get_current_user_id
from db import get_db

router = APIRouter(prefix="/auth", tags=["auth"])


def _public_user(doc) -> UserOut:
    return UserOut(id=doc["id"], email=doc["email"], name=doc["name"], createdAt=doc["createdAt"])


@router.post("/register", response_model=AuthResponse)
async def register(body: UserRegister):
    db = get_db()
    email = body.email.lower()
    existing = await db.users.find_one({"email": email})
    if existing:
        raise HTTPException(status_code=409, detail="Email already registered")
    user = {
        "id": new_id(),
        "email": email,
        "name": body.name,
        "passwordHash": hash_password(body.password),
        "createdAt": utcnow(),
    }
    await db.users.insert_one(user)
    token = create_token(user["id"])
    return AuthResponse(token=token, user=_public_user(user))


@router.post("/login", response_model=AuthResponse)
async def login(body: UserLogin):
    db = get_db()
    user = await db.users.find_one({"email": body.email.lower()})
    if not user or not verify_password(body.password, user.get("passwordHash", "")):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    token = create_token(user["id"])
    return AuthResponse(token=token, user=_public_user(user))


@router.get("/me", response_model=UserOut)
async def me(user_id: str = Depends(get_current_user_id)):
    db = get_db()
    user = await db.users.find_one({"id": user_id})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return _public_user(user)
