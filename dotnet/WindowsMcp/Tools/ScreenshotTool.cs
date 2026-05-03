using System.Drawing;
using System.Drawing.Imaging;
using System.Text.Json.Nodes;
using WindowsMcp.Mcp;

namespace WindowsMcp.Tools;

public class ScreenshotTool : IMcpTool
{
    public string Name => "screenshot";
    public string Description => "Capture the full screen or a specific region and save as PNG";

    public JsonObject InputSchema => new()
    {
        ["type"] = "object",
        ["properties"] = new JsonObject
        {
            ["x"] = new JsonObject { ["type"] = "integer", ["default"] = 0 },
            ["y"] = new JsonObject { ["type"] = "integer", ["default"] = 0 },
            ["width"] = new JsonObject { ["type"] = "integer", ["default"] = 1920 },
            ["height"] = new JsonObject { ["type"] = "integer", ["default"] = 1080 },
            ["output_path"] = new JsonObject
            {
                ["type"] = "string", ["description"] = "Output file path (optional, defaults to temp dir)",
            },
        },
        ["required"] = new JsonArray(),
    };

    public Task<JsonNode> InvokeAsync(JsonObject args)
    {
        int x = args["x"]?.GetValue<int>() ?? 0;
        int y = args["y"]?.GetValue<int>() ?? 0;
        int w = args["width"]?.GetValue<int>() ?? (Screen.PrimaryScreen?.Bounds.Width ?? 1920);
        int h = args["height"]?.GetValue<int>() ?? (Screen.PrimaryScreen?.Bounds.Height ?? 1080);
        string path = args["output_path"]?.GetValue<string>()
            ?? Path.Combine(Path.GetTempPath(), $"mcp_screenshot_{DateTime.UtcNow:yyyyMMddHHmmss}.png");

        using var bmp = new Bitmap(w, h);
        using var g = Graphics.FromImage(bmp);
        g.CopyFromScreen(x, y, 0, 0, new Size(w, h));
        bmp.Save(path, ImageFormat.Png);

        JsonNode result = new JsonObject
        {
            ["status"] = "ok", ["path"] = path, ["width"] = w, ["height"] = h,
        };
        return Task.FromResult(result);
    }
}
