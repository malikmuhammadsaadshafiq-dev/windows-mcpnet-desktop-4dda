using System.Runtime.InteropServices;
using System.Text.Json.Nodes;
using WindowsMcp.Mcp;

namespace WindowsMcp.Tools;

public class KeyboardTool : IMcpTool
{
    public string Name => "keyboard_type";
    public string Description => "Type a string of text using simulated keyboard events";

    public JsonObject InputSchema => new()
    {
        ["type"] = "object",
        ["properties"] = new JsonObject
        {
            ["text"] = new JsonObject { ["type"] = "string", ["description"] = "Text to type" },
            ["delay_ms"] = new JsonObject
            {
                ["type"] = "integer", ["description"] = "Delay between keystrokes in ms", ["default"] = 30,
            },
        },
        ["required"] = new JsonArray("text"),
    };

    [DllImport("user32.dll")]
    private static extern void keybd_event(byte vk, byte scan, uint flags, int extra);
    private const uint KEYEVENTF_KEYUP = 0x0002;

    public async Task<JsonNode> InvokeAsync(JsonObject args)
    {
        string text = args["text"]?.GetValue<string>() ?? "";
        int delay = args["delay_ms"]?.GetValue<int>() ?? 30;

        foreach (char c in text)
        {
            var vk = (byte)char.ToUpper(c);
            keybd_event(vk, 0, 0, 0);
            keybd_event(vk, 0, KEYEVENTF_KEYUP, 0);
            if (delay > 0) await Task.Delay(delay);
        }

        JsonNode result = new JsonObject
        {
            ["status"] = "ok", ["chars_typed"] = text.Length, ["text"] = text,
        };
        return result;
    }
}
