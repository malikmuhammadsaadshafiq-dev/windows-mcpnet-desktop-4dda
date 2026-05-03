import json
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from api.models import ToolRow

# (name, description, category, input_schema_dict, example_dict)
_T = [
    ("mouse_click", "Click the mouse at given screen coordinates", "mouse",
     {"type":"object","properties":{"x":{"type":"integer"},"y":{"type":"integer"},"button":{"type":"string","enum":["left","right","middle"],"default":"left"}},"required":["x","y"]},
     {"x":960,"y":540,"button":"left"}),
    ("mouse_move", "Move cursor to coordinates without clicking", "mouse",
     {"type":"object","properties":{"x":{"type":"integer"},"y":{"type":"integer"}},"required":["x","y"]},
     {"x":200,"y":300}),
    ("mouse_scroll", "Scroll the mouse wheel at a screen position", "mouse",
     {"type":"object","properties":{"x":{"type":"integer"},"y":{"type":"integer"},"delta":{"type":"integer","description":"Positive = scroll down"}},"required":["x","y","delta"]},
     {"x":640,"y":400,"delta":3}),
    ("mouse_drag", "Click-drag from one screen position to another", "mouse",
     {"type":"object","properties":{"from_x":{"type":"integer"},"from_y":{"type":"integer"},"to_x":{"type":"integer"},"to_y":{"type":"integer"}},"required":["from_x","from_y","to_x","to_y"]},
     {"from_x":100,"from_y":100,"to_x":400,"to_y":400}),
    ("keyboard_type", "Type text using the keyboard", "keyboard",
     {"type":"object","properties":{"text":{"type":"string","description":"Text to type"}},"required":["text"]},
     {"text":"Hello from MCP!"}),
    ("keyboard_hotkey", "Press a keyboard hotkey combination", "keyboard",
     {"type":"object","properties":{"keys":{"type":"array","items":{"type":"string"},"description":"Keys to press, e.g. [\"ctrl\",\"c\"]"}},"required":["keys"]},
     {"keys":["ctrl","c"]}),
    ("screenshot", "Capture the full screen or a specific region", "screen",
     {"type":"object","properties":{"x":{"type":"integer","default":0},"y":{"type":"integer","default":0},"width":{"type":"integer","default":1920},"height":{"type":"integer","default":1080}},"required":[]},
     {"x":0,"y":0,"width":1920,"height":1080}),
    ("window_list", "List all visible application windows", "window",
     {"type":"object","properties":{},"required":[]},
     {}),
    ("window_activate", "Bring a window to the foreground by title", "window",
     {"type":"object","properties":{"title":{"type":"string","description":"Partial window title to match"}},"required":["title"]},
     {"title":"Notepad"}),
    ("window_resize", "Resize a window to given pixel dimensions", "window",
     {"type":"object","properties":{"title":{"type":"string"},"width":{"type":"integer"},"height":{"type":"integer"}},"required":["title","width","height"]},
     {"title":"Notepad","width":800,"height":600}),
    ("window_close", "Close a window by its title", "window",
     {"type":"object","properties":{"title":{"type":"string"}},"required":["title"]},
     {"title":"Notepad"}),
    ("run_application", "Launch an application by path or executable name", "system",
     {"type":"object","properties":{"path":{"type":"string","description":"Executable path or app name"},"args":{"type":"array","items":{"type":"string"},"default":[]}},"required":["path"]},
     {"path":"notepad.exe"}),
]


async def seed_tools(db: AsyncSession) -> None:
    result = await db.execute(select(ToolRow.name))
    existing = {r[0] for r in result.all()}
    for name, desc, cat, schema, example in _T:
        if name not in existing:
            db.add(ToolRow(
                name=name, description=desc, category=cat,
                input_schema_json=json.dumps(schema),
                example_json=json.dumps(example),
            ))
    await db.commit()
