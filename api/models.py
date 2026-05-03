from datetime import datetime
from sqlalchemy import Column, String, DateTime, Text, Integer
from sqlalchemy.orm import DeclarativeBase
from pydantic import BaseModel, EmailStr
from typing import Any, Optional


class Base(DeclarativeBase):
    pass


class ToolRow(Base):
    __tablename__ = "tools"
    id = Column(Integer, primary_key=True, autoincrement=True)
    name = Column(String, unique=True, nullable=False)
    description = Column(Text, nullable=False)
    input_schema_json = Column(Text, nullable=False)
    category = Column(String, nullable=False)
    example_json = Column(Text, nullable=False)


class SessionRow(Base):
    __tablename__ = "sessions"
    id = Column(String, primary_key=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    expires_at = Column(DateTime, nullable=False)
    state_json = Column(Text, default="{}")


class WaitlistRow(Base):
    __tablename__ = "waitlist"
    id = Column(Integer, primary_key=True, autoincrement=True)
    email = Column(String, unique=True, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    source = Column(String, default="landing")


class FeedbackRow(Base):
    __tablename__ = "feedback"
    id = Column(Integer, primary_key=True, autoincrement=True)
    email = Column(String, nullable=True)
    message = Column(Text, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)


class StatsCacheRow(Base):
    __tablename__ = "stats_cache"
    key = Column(String, primary_key=True)
    value_json = Column(Text, nullable=False)
    fetched_at = Column(DateTime, default=datetime.utcnow)


# ─── Pydantic Schemas ───────────────────────────────────────────────────────

class ToolOut(BaseModel):
    id: int
    name: str
    description: str
    input_schema: dict
    category: str
    example: dict
    model_config = {"from_attributes": True}


class SessionOut(BaseModel):
    session_id: str
    expires_at: datetime


class InvokeRequest(BaseModel):
    tool: str
    arguments: dict[str, Any] = {}


class InvokeResponse(BaseModel):
    result: Any
    screenshot_url: Optional[str] = None
    duration_ms: int


class WaitlistIn(BaseModel):
    email: EmailStr
    source: str = "landing"


class FeedbackIn(BaseModel):
    email: Optional[str] = None
    message: str


class StatsOut(BaseModel):
    github_stars: int
    downloads: int
    tool_count: int
