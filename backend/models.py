from pydantic import BaseModel

class User(BaseModel):
    email: str
    password: str

class Login(BaseModel):
    email: str
    password: str

class VaultItem(BaseModel):
    title: str | None = None
    username: str | None = None
    password: str | None = None
    url: str | None = None
    notes: str | None = None

