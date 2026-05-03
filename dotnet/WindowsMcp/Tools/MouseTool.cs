using System.Runtime.InteropServices;
using System.Text.Json.Nodes;
using WindowsMcp.Mcp;

namespace WindowsMcp.Tools;

public class MouseTool : IMcpTool
{
    public string Name => "mouse_click";
    public string Description => "Click the mouse at given screen coordinates (left/right/middle button)";

    public JsonObject InputSchema => new()
    {
        ["type"] = "object",
        ["properties"] = new JsonObject
        {
            ["x"] = new JsonObject { ["type"] = "integer", ["description"] = "X screen coordinate" },
            ["y"] = new JsonObject { ["type"] = "integer", ["description"] = "Y screen coordinate" },
            ["button"] = new JsonObject
            {
                ["type"] = "string",
                ["enum"] = new JsonArray("left", "right", "middle"),
                ["default"] = "left",
            },
        },
        ["required"] = new JsonArray("x", "y"),
    };

    [DllImport("user32.dll")] private static extern bool SetCursorPos(int x, int y);
    [DllImport("user32.dll")] private static extern void mouse_event(uint flags, int dx, int dy, uint data, int extra);

    private const uint LEFTDOWN = 0x0002, LEFTUP = 0x0004;
    private const uint RIGHTDOWN = 0x0008, RIGHTUP = 0x0010;
    private const uint MIDDLEDOWN = 0x0020, MIDDLEUP = 0x0040;

    public Task<JsonNode> InvokeAsync(JsonObject args)
    {
        int x = args["x"]?.GetValue<int>() ?? 0;
        int y = args["y"]?.GetValue<int>() ?? 0;
        string button = args["button"]?.GetValue<string>() ?? "left";

        SetCursorPos(x, y);
        (uint down, uint up) = button switch
        {
            "right" => (RIGHTDOWN, RIGHTUP),
            "middle" => (MIDDLEDOWN, MIDDLEUP),
            _ => (LEFTDOWN, LEFTUP),
        };
        mouse_event(down, x, y, 0, 0);
        mouse_event(up, x, y, 0, 0);

        JsonNode result = new JsonObject
        {
            ["status"] = "ok", ["clicked"] = true, ["x"] = x, ["y"] = y, ["button"] = button,
        };
        return Task.FromResult(result);
    }
}
