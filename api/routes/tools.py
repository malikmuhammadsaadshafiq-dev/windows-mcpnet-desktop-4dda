import json
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from api.database import get_db
from api.models import ToolRow, ToolOut

router = APIRouter(prefix="/api", tags=["tools"])


def _row_to_out(row: ToolRow) -> ToolOut:
    return ToolOut(
        id=row.id,
        name=row.name,
        description=row.description,
        input_schema=json.loads(row.input_schema_json),
        category=row.category,
        example=json.loads(row.example_json),
    )


@router.get("/tools", response_model=list[ToolOut])
async def list_tools(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(ToolRow).order_by(ToolRow.id))
    return [_row_to_out(row) for row in result.scalars().all()]


@router.get("/tools/{name}", response_model=ToolOut)
async def get_tool(name: str, db: AsyncSession = Depends(get_db)):
    from fastapi import HTTPException
    from sqlalchemy import select as sel
    result = await db.execute(sel(ToolRow).where(ToolRow.name == name))
    row = result.scalar_one_or_none()
    if not row:
        raise HTTPException(404, f"Tool '{name}' not found")
    return _row_to_out(row)
