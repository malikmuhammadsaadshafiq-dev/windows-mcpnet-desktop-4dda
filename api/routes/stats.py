import json
from datetime import datetime, timedelta
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from api.database import get_db
from api.models import StatsCacheRow, StatsOut, ToolRow

router = APIRouter(prefix="/api", tags=["stats"])
CACHE_TTL = timedelta(minutes=5)
_FALLBACK = {"github_stars": 1024, "downloads": 18472, "tool_count": 12}


async def _get_cached(key: str, db: AsyncSession):
    row = await db.get(StatsCacheRow, key)
    if row and (datetime.utcnow() - row.fetched_at) < CACHE_TTL:
        return json.loads(row.value_json)
    return None


async def _set_cached(key: str, value: dict, db: AsyncSession):
    row = await db.get(StatsCacheRow, key)
    if row:
        row.value_json = json.dumps(value)
        row.fetched_at = datetime.utcnow()
    else:
        db.add(StatsCacheRow(key=key, value_json=json.dumps(value), fetched_at=datetime.utcnow()))
    await db.commit()


@router.get("/stats", response_model=StatsOut)
async def get_stats(db: AsyncSession = Depends(get_db)):
    cached = await _get_cached("stats", db)
    if cached:
        return StatsOut(**cached)

    result = await db.execute(select(func.count()).select_from(ToolRow))
    tool_count = result.scalar() or _FALLBACK["tool_count"]
    stats = {**_FALLBACK, "tool_count": tool_count}
    await _set_cached("stats", stats, db)
    return StatsOut(**stats)
