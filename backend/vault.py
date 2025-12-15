from fastapi import APIRouter, HTTPException, Request
from models import VaultItem
from db import db
import jwt
import os
from bson import ObjectId

router = APIRouter()

#  to check is user have access to fetch vault info
async def auth(req: Request):
    token = req.headers.get("Authorization")
    if not token:
        raise HTTPException(401, "No token")

    token = token.replace("Bearer ", "")

    try:
        data = jwt.decode(token, os.getenv("JWT_SECRET"), algorithms=["HS256"])
        return data["id"]
    except:
        raise HTTPException(401, "Invalid token")

# store password it in backend
@router.post("/")
async def create(item: VaultItem, req: Request):
    uid = await auth(req)

    doc = item.dict()
    doc["userId"] = uid

    res = await db.vault.insert_one(doc)
    doc["_id"] = str(res.inserted_id)

    return doc


#  get all password and show them at frontend
@router.get("/")
async def get_all(req: Request):
    uid = await auth(req)

    items = await db.vault.find({"userId": uid}).to_list(None)
    for i in items:
        i["_id"] = str(i["_id"])

    return items


# update previous password
@router.put("/{id}")
async def update(id: str, item: VaultItem, req: Request):
    uid = await auth(req)

    updated = await db.vault.find_one_and_update(
        {"_id": ObjectId(id), "userId": uid},
        {"$set": item.dict()},
        return_document=True
    )

    if not updated:
        raise HTTPException(404, "Item not found")

    updated["_id"] = str(updated["_id"])
    return updated


#  delete the password from db
@router.delete("/{id}")
async def delete(id: str, req: Request):
    uid = await auth(req)

    await db.vault.delete_one({"_id": ObjectId(id), "userId": uid})

    return {"msg": "Deleted"}





a(){
    int n = 2*2*k;
    for(int i = 1; i<=n; i++){
        j = 2;
        while(j<=n){
            j = j*2;
            print("hello");
        }
         
    }
}