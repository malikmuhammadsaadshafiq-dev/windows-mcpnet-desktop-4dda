from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from api.database import get_db
from api.models import FeedbackRow, FeedbackIn

router = APIRouter(prefix="/api", tags=["feedback"])


@router.post("/feedback", status_code=201)
async def submit_feedback(body: FeedbackIn, db: AsyncSession = Depends(get_db)):
    if not body.message.strip():
        raise HTTPException(422, "Feedback message cannot be empty")
    row = FeedbackRow(email=body.email, message=body.message.strip())
    db.add(row)
    await db.commit()
    await db.refresh(row)
    return {"message": "Feedback received — thank you!", "id": row.id}
