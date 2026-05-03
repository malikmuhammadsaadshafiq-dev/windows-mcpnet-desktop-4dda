# WindowsMcp — .NET 8 MCP Server

A minimal C# .NET 8 console app that exposes Windows desktop automation as MCP tools via JSON-RPC 2.0 over stdio.

## Prerequisites

- .NET 8 SDK — https://dotnet.microsoft.com/download
- Windows 10 / 11 (uses `user32.dll` P/Invoke + `System.Drawing` GDI+)

## Quick Start

```bash
cd dotnet/WindowsMcp
dotnet restore
dotnet run
```

The server reads newline-delimited JSON-RPC 2.0 messages from **stdin** and writes responses to **stdout**.  
Diagnostic logs go to **stderr** so they don't corrupt the transport.

## MCP Protocol (JSON-RPC 2.0 over stdio)

```jsonc
// 1. Initialise
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{}}

// 2. List available tools
{"jsonrpc":"2.0","id":2,"method":"tools/list","params":{}}

// 3. Invoke a tool
{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"mouse_click","arguments":{"x":960,"y":540,"button":"left"}}}
```

## Available Tools

| Tool | Category | Description |
|------|----------|-------------|
| `mouse_click` | mouse | Click at screen coordinates |
| `keyboard_type` | keyboard | Type text via simulated keystrokes |
| `screenshot` | screen | Capture full screen or region → PNG |
| `window_list` | window | Enumerate all visible windows |

> More tools (mouse_move, mouse_scroll, mouse_drag, keyboard_hotkey, window_activate, window_resize, window_close, run_application) are mocked by the Python FastAPI companion and can be added here by implementing `IMcpTool`.

## Architecture

```
Program.cs
  └─ JsonRpcServer          (Mcp/JsonRpcServer.cs)  — JSON-RPC dispatcher
       ├─ MouseTool          (Tools/MouseTool.cs)     — user32.dll mouse_event
       ├─ KeyboardTool       (Tools/KeyboardTool.cs)  — user32.dll keybd_event
       ├─ ScreenshotTool     (Tools/ScreenshotTool.cs)— System.Drawing GDI+
       └─ WindowTool         (Tools/WindowTool.cs)    — EnumWindows P/Invoke
```

## Adding a New Tool

1. Create `Tools/MyTool.cs` implementing `IMcpTool`
2. Register it in `Program.cs`: `server.RegisterTool(new MyTool());`

## NuGet Dependencies

| Package | Purpose |
|---------|---------|
| `ModelContextProtocol` | MCP protocol types (future integration) |
| `System.Drawing.Common` | GDI+ screenshot capture |
