import json, asyncio, uuid, os
from datetime import datetime, timedelta
from fastapi import APIRouter, Depends, Header, HTTPException, Request
from sqlalchemy.ext.asyncio import AsyncSession
from sse_starlette.sse import EventSourceResponse
from api.database import get_db
from api.models import SessionRow, InvokeRequest, InvokeResponse, SessionOut
from api.rate_limiter import limiter

router = APIRouter(prefix="/api/playground", tags=["playground"])
DEMO_KEY = os.getenv("DEMO_KEY", "windows-mcp-demo-2024")
SESSION_TTL = timedelta(hours=1)

_SHOTS: dict[str, str] = {
    "mouse_click": "/static/demo/mouse_click.png",
    "screenshot": "/static/demo/screenshot.png",
    "window_list": "/static/demo/window_list.png",
    "window_activate": "/static/demo/window_activate.png",
}

_CANNED: dict = {
    "mouse_click":    lambda a: {"status":"ok","clicked":True,"x":a.get("x"),"y":a.get("y"),"button":a.get("button","left")},
    "mouse_move":     lambda a: {"status":"ok","moved":True,"x":a.get("x"),"y":a.get("y")},
    "mouse_scroll":   lambda a: {"status":"ok","scrolled":True,"delta":a.get("delta",1),"ticks":abs(a.get("delta",1))},
    "mouse_drag":     lambda a: {"status":"ok","dragged":True,"from":{"x":a.get("from_x"),"y":a.get("from_y")},"to":{"x":a.get("to_x"),"y":a.get("to_y")}},
    "keyboard_type":  lambda a: {"status":"ok","typed":a.get("text",""),"chars":len(a.get("text",""))},
    "keyboard_hotkey":lambda a: {"status":"ok","hotkey":"+".join(a.get("keys",[])),"fired":True},
    "screenshot":     lambda _: {"status":"ok","path":"/tmp/screenshot.png","width":1920,"height":1080},
    "window_list":    lambda _: {"status":"ok","windows":[{"title":"Notepad","hwnd":"0x1A2B","pid":1234},{"title":"Calculator","hwnd":"0x3C4D","pid":5678},{"title":"File Explorer","hwnd":"0x5E6F","pid":9012}]},
    "window_activate":lambda a: {"status":"ok","activated":True,"title":a.get("title")},
    "window_resize":  lambda a: {"status":"ok","resized":True,"title":a.get("title"),"width":a.get("width"),"height":a.get("height")},
    "window_close":   lambda a: {"status":"ok","closed":True,"title":a.get("title")},
    "run_application":lambda a: {"status":"ok","launched":True,"path":a.get("path"),"pid":9999},
}

_SSE_EVENTS = [
    {"type":"init","message":"Session connected to MCP control plane"},
    {"type":"scan","message":"Scanning desktop environment"},
    {"type":"detect","message":"12 Windows-MCP tools loaded and registered"},
    {"type":"ready","message":"Playground ready — invoke any tool"},
]


async def _check_key(x_demo_key: str = Header(None)):
    if x_demo_key != DEMO_KEY:
        raise HTTPException(401, "Invalid or missing X-Demo-Key header")


@router.post("/session", response_model=SessionOut)
async def create_session(db: AsyncSession = Depends(get_db)):
    sid = str(uuid.uuid4())
    exp = datetime.utcnow() + SESSION_TTL
    db.add(SessionRow(id=sid, created_at=datetime.utcnow(), expires_at=exp))
    await db.commit()
    return SessionOut(session_id=sid, expires_at=exp)


@router.post("/{session_id}/invoke", response_model=InvokeResponse)
@limiter.limit("10/minute")
async def invoke_tool(
    request: Request, session_id: str, body: InvokeRequest,
    db: AsyncSession = Depends(get_db), _: None = Depends(_check_key),
):
    row = await db.get(SessionRow, session_id)
    if not row or row.expires_at < datetime.utcnow():
        raise HTTPException(404, "Session not found or expired")
    fn = _CANNED.get(body.tool)
    if not fn:
        raise HTTPException(400, f"Unknown tool: {body.tool}")
    return InvokeResponse(result=fn(body.arguments), screenshot_url=_SHOTS.get(body.tool), duration_ms=42)


@router.get("/{session_id}/events")
async def session_events(session_id: str, db: AsyncSession = Depends(get_db)):
    row = await db.get(SessionRow, session_id)
    if not row:
        raise HTTPException(404, "Session not found")

    async def gen():
        for e in _SSE_EVENTS:
            yield {"data": json.dumps(e)}
            await asyncio.sleep(0.6)

    return EventSourceResponse(gen())
