using WindowsMcp.Mcp;
using WindowsMcp.Tools;

// Windows-MCP: JSON-RPC MCP server over stdio
// Usage: dotnet run  (then pipe JSON-RPC messages to stdin)

var server = new JsonRpcServer();
server.RegisterTool(new MouseTool());
server.RegisterTool(new KeyboardTool());
server.RegisterTool(new ScreenshotTool());
server.RegisterTool(new WindowTool());

Console.Error.WriteLine("[WindowsMcp] MCP server ready — listening on stdio (JSON-RPC 2.0)");
await server.RunAsync();
