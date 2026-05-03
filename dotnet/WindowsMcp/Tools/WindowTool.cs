using System.Runtime.InteropServices;
using System.Text;
using System.Text.Json.Nodes;
using WindowsMcp.Mcp;

namespace WindowsMcp.Tools;

public class WindowTool : IMcpTool
{
    public string Name => "window_list";
    public string Description => "List all visible application windows with title, handle, and PID";
    public JsonObject InputSchema => new() { ["type"] = "object", ["properties"] = new JsonObject(), ["required"] = new JsonArray() };

    [DllImport("user32.dll")] private static extern bool EnumWindows(EnumWindowsProc lpEnum, IntPtr lp);
    [DllImport("user32.dll")] private static extern bool IsWindowVisible(IntPtr hWnd);
    [DllImport("user32.dll")] private static extern int GetWindowText(IntPtr hWnd, StringBuilder sb, int max);
    [DllImport("user32.dll")] private static extern uint GetWindowThreadProcessId(IntPtr hWnd, out uint pid);
    [DllImport("user32.dll")] private static extern bool SetForegroundWindow(IntPtr hWnd);
    private delegate bool EnumWindowsProc(IntPtr hWnd, IntPtr lp);

    public Task<JsonNode> InvokeAsync(JsonObject _)
    {
        var windows = new JsonArray();
        EnumWindows((hWnd, __) =>
        {
            if (!IsWindowVisible(hWnd)) return true;
            var sb = new StringBuilder(256);
            int len = GetWindowText(hWnd, sb, 256);
            if (len > 0)
            {
                GetWindowThreadProcessId(hWnd, out uint pid);
                windows.Add(new JsonObject
                {
                    ["hwnd"] = $"0x{hWnd:X}",
                    ["title"] = sb.ToString(),
                    ["pid"] = pid,
                });
            }
            return true;
        }, IntPtr.Zero);

        JsonNode result = new JsonObject { ["status"] = "ok", ["count"] = windows.Count, ["windows"] = windows };
        return Task.FromResult(result);
    }
}
