using System.Text.Json;
using System.Text.Json.Nodes;

namespace WindowsMcp.Mcp;

public interface IMcpTool
{
    string Name { get; }
    string Description { get; }
    JsonObject InputSchema { get; }
    Task<JsonNode> InvokeAsync(JsonObject arguments);
}

public class JsonRpcServer
{
    private readonly Dictionary<string, IMcpTool> _tools = new();

    public void RegisterTool(IMcpTool tool) => _tools[tool.Name] = tool;

    public async Task RunAsync()
    {
        using var reader = new StreamReader(Console.OpenStandardInput());
        string? line;
        while ((line = await reader.ReadLineAsync()) != null)
        {
            if (string.IsNullOrWhiteSpace(line)) continue;
            try { await HandleRequestAsync(line.Trim()); }
            catch (Exception ex) { WriteError(0, -32603, ex.Message); }
        }
    }

    private async Task HandleRequestAsync(string line)
    {
        var req = JsonNode.Parse(line)?.AsObject() ?? throw new Exception("Invalid JSON-RPC request");
        int id = req["id"]?.GetValue<int>() ?? 0;
        string method = req["method"]?.GetValue<string>() ?? "";
        var p = req["params"]?.AsObject() ?? new JsonObject();

        JsonNode result = method switch
        {
            "tools/list" => JsonSerializer.SerializeToNode(
                _tools.Values.Select(t => new
                {
                    name = t.Name,
                    description = t.Description,
                    inputSchema = t.InputSchema,
                }))!,
            "tools/call" => await InvokeToolAsync(p, id),
            "initialize" => new JsonObject
            {
                ["protocolVersion"] = "2024-11-05",
                ["capabilities"] = new JsonObject { ["tools"] = new JsonObject() },
                ["serverInfo"] = new JsonObject { ["name"] = "WindowsMcp", ["version"] = "1.0.0" },
            },
            _ => throw new Exception($"Unknown method: {method}"),
        };

        WriteResult(id, result);
    }

    private async Task<JsonNode> InvokeToolAsync(JsonObject p, int id)
    {
        string name = p["name"]?.GetValue<string>() ?? throw new Exception("Missing tool name");
        if (!_tools.TryGetValue(name, out var tool))
            throw new Exception($"Unknown tool: {name}");
        var args = p["arguments"]?.AsObject() ?? new JsonObject();
        return await tool.InvokeAsync(args);
    }

    private static void WriteResult(int id, JsonNode result)
    {
        var resp = new JsonObject { ["jsonrpc"] = "2.0", ["id"] = id, ["result"] = result };
        Console.WriteLine(resp.ToJsonString());
        Console.Out.Flush();
    }

    private static void WriteError(int id, int code, string msg)
    {
        var resp = new JsonObject
        {
            ["jsonrpc"] = "2.0", ["id"] = id,
            ["error"] = new JsonObject { ["code"] = code, ["message"] = msg },
        };
        Console.WriteLine(resp.ToJsonString());
        Console.Out.Flush();
    }
}
