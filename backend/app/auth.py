
from pwdlib import PasswordHash
from jose import jwt
from datetime import datetime, timedelta, timezone


# Security configuration
password_hash = PasswordHash.recommended()

SECRET_KEY = "change-this-to-a-long-random-secret-before-deployment"
ALGORITHM = "HS256"

ACCESS_TOKEN_EXPIRE_MINUTES = 30
PASSWORD_RESET_EXPIRE_MINUTES = 15


# Password hashing
def hash_password(password: str):
    return password_hash.hash(password)


def verify_password(plain_password: str, hashed_password: str):
    return password_hash.verify(plain_password, hashed_password)


# Login access token
def create_access_token(data: dict):
    to_encode = data.copy()

    expire = datetime.now(timezone.utc) + timedelta(
        minutes=ACCESS_TOKEN_EXPIRE_MINUTES
    )

    to_encode.update({"exp": expire})

    return jwt.encode(
        to_encode,
        SECRET_KEY,
        algorithm=ALGORITHM
    )


# Create password reset token
def create_password_reset_token(email: str):
    expire = datetime.now(timezone.utc) + timedelta(
        minutes=PASSWORD_RESET_EXPIRE_MINUTES
    )

    data = {
        "sub": email,
        "purpose": "password_reset",
        "exp": expire
    }

    return jwt.encode(
        data,
        SECRET_KEY,
        algorithm=ALGORITHM
    )


# Verify password reset token
def verify_password_reset_token(token: str):
    try:
        payload = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=[ALGORITHM]
        )

        if payload.get("purpose") != "password_reset":
            return None

        return payload.get("sub")

    except Exception:
        return None
