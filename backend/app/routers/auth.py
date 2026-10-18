import os
from datetime import datetime, timedelta, timezone

import jwt
from dotenv import load_dotenv
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, EmailStr
from pwdlib import PasswordHash

from app.db.mysql import get_mysql_connection

load_dotenv()

router = APIRouter(prefix="/auth", tags=["Authentication"])
password_hash = PasswordHash.recommended()

SECRET_KEY = os.getenv("SECRET_KEY")
if not SECRET_KEY:
    raise RuntimeError("SECRET_KEY must be configured in backend/.env")

ALGORITHM = "HS256"
TOKEN_EXPIRE_MINUTES = 30


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


@router.post("/login")
def login(data: LoginRequest):
    conn = get_mysql_connection()
    cursor = conn.cursor(dictionary=True)

    try:
        cursor.execute(
            """
            SELECT User_id, Name, Email, Password_hash, Role, Status
            FROM USER_ACCOUNT
            WHERE Email = %s
            """,
            (data.email,),
        )
        user = cursor.fetchone()
    finally:
        cursor.close()
        conn.close()

    if (
        not user
        or not user["Password_hash"]
        or user["Password_hash"].startswith("HASHED_PASSWORD_")
        or not password_hash.verify(data.password, user["Password_hash"])
    ):
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password",
        )

    if user["Status"] != "Active":
        raise HTTPException(status_code=403, detail="Account is inactive")

    now = datetime.now(timezone.utc)
    payload = {
        "sub": str(user["User_id"]),
        "role": user["Role"],
        "iat": now,
        "exp": now + timedelta(minutes=TOKEN_EXPIRE_MINUTES),
    }
    token = jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)

    return {
        "access_token": token,
        "token_type": "bearer",
        "expires_in": TOKEN_EXPIRE_MINUTES * 60,
        "user": {
            "user_id": user["User_id"],
            "name": user["Name"],
            "email": user["Email"],
            "role": user["Role"],
        },
    }
