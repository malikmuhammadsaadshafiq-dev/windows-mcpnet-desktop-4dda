import os
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from slowapi.errors import RateLimitExceeded
from slowapi import _rate_limit_exceeded_handler
from api.database import init_db, AsyncSessionLocal
from api.seed import seed_tools
from api.rate_limiter import limiter
from api.routes import stats, tools, playground, waitlist, feedback


@asynccontextmanager
async def lifespan(app: FastAPI):
    await init_db()
    async with AsyncSessionLocal() as db:
        await seed_tools(db)
    yield


app = FastAPI(
    title="Windows-MCP API",
    description=(
        "Marketing companion API + simulated MCP control plane for Windows desktop automation. "
        "Mirrors the JSON-RPC tool surface of the .NET MCP server so the landing-page "
        "playground works without a Windows host."
    ),
    version="1.0.0",
    lifespan=lifespan,
)

# ── Rate limiting ────────────────────────────────────────────────────────────
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

# ── CORS ─────────────────────────────────────────────────────────────────────
_origins = os.getenv("CORS_ORIGINS", "*").split(",")
app.add_middleware(
    CORSMiddleware,
    allow_origins=_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Routes ───────────────────────────────────────────────────────────────────
app.include_router(stats.router)
app.include_router(tools.router)
app.include_router(playground.router)
app.include_router(waitlist.router)
app.include_router(feedback.router)


@app.get("/", tags=["health"])
async def root():
    return {"service": "Windows-MCP API", "docs": "/docs", "status": "ok"}


@app.get("/health", tags=["health"])
async def health():
    return {"status": "ok"}
