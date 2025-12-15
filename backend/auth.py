from fastapi import APIRouter, HTTPException
from db import db
from models import User, Login
import bcrypt
import jwt
import os

router = APIRouter()


@router.post("/signup")
async def signup(data: User):
    exists = await db.users.find_one({"email": data.email})
    if exists:
        raise HTTPException(400, "User exists,please login")
    hashed = bcrypt.hashpw(data.password.encode(), bcrypt.gensalt()).decode()
    await db.users.insert_one({"email": data.email, "password": hashed})
    return {"msg": "User registered"}

@router.post("/login")
async def login(data: Login):
    user = await db.users.find_one({"email": data.email})
    if not user:
        raise HTTPException(400, "Invalid email or password")
    if not bcrypt.checkpw(data.password.encode(), user["password"].encode()):
        raise HTTPException(400, "Invalid email or password")
    token = jwt.encode({"id": str(user["_id"])}, os.getenv("JWT_SECRET"))
    return {"token": token, "userId": str(user["_id"])}
