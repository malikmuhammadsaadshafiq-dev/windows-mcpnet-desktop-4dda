from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.exc import IntegrityError
from api.database import get_db
from api.models import WaitlistRow, WaitlistIn

router = APIRouter(prefix="/api", tags=["waitlist"])


@router.post("/waitlist", status_code=201)
async def join_waitlist(body: WaitlistIn, db: AsyncSession = Depends(get_db)):
    db.add(WaitlistRow(email=str(body.email), source=body.source))
    try:
        await db.commit()
    except IntegrityError:
        await db.rollback()
        raise HTTPException(409, "Email already registered on waitlist")
    return {"message": "Successfully added to waitlist", "email": str(body.email)}
