from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, EmailStr
from pwdlib import PasswordHash
from app.db.mysql import get_mysql_connection

router = APIRouter(prefix="/auth", tags=["Authentication"])

password_hash = PasswordHash.recommended()


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


@router.post("/login")
def login(data: LoginRequest):
    conn = get_mysql_connection()
    cursor = conn.cursor(dictionary=True)

    try:
        query = """
            SELECT User_id, Name, Email, Password_hash, Role, Status
            FROM USER_ACCOUNT
            WHERE Email = %s
        """
        cursor.execute(query, (data.email,))
        user = cursor.fetchone()

        if (
            not user
            or not user["Password_hash"]
            or user["Password_hash"].startswith("HASHED_PASSWORD_")
            or not password_hash.verify(
                data.password, user["Password_hash"]
            )
        ):
            raise HTTPException(
                status_code=401,
                detail="Invalid email or password",
            )

        if user["Status"] != "Active":
            raise HTTPException(
                status_code=403,
                detail="Account is inactive",
            )

        return {
            "message": "Login successful",
            "user": {
                "user_id": user["User_id"],
                "name": user["Name"],
                "email": user["Email"],
                "role": user["Role"],
            },
        }

    finally:
        cursor.close()
        conn.close()
