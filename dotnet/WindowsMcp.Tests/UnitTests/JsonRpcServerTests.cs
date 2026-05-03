using Xunit;
using Moq;
using System.Text.Json;
using WindowsMcp.Core;


namespace WindowsMcp.Tests.UnitTests
{
    public class JsonRpcServerTests
    {
        private readonly JsonRpcServer _server;
        
        public JsonRpcServerTests()
        {
            _server = new JsonRpcServer();
        }
        
        [Fact]
        public async Task ParseToolsListRequest_ReturnsValidResponse()
        {
            // Arrange
            var request = new
            {
                jsonrpc = "2.0",
                method = "tools/list",
                id = 1
            };
            
            var json = JsonSerializer.Serialize(request);
            
            // Act
            var response = await _server.HandleRequest(json);
            
            // Assert
            Assert.NotNull(response);
            var responseObj = JsonSerializer.Deserialize<JsonElement>(response);
            Assert.True(responseObj.GetProperty("jsonrpc").GetString() == "2.0");
            Assert.True(responseObj.GetProperty("id").GetInt32() == 1);
            Assert.True(responseObj.TryGetProperty("result", out var result));
        }
        
        [Fact]
        public async Task ParseToolsCallRequest_WithClickAt_Succeeds()
        {
            // Arrange
            var request = new
            {
                jsonrpc = "2.0",
                method = "tools/call",
                id = 2,
                @params = new
                {
                    name = "click_at",
                    arguments = new { x = 100, y = 200 }
                }
            };
            
            var json = JsonSerializer.Serialize(request);
            
            // Act
            var response = await _server.HandleRequest(json);
            
            // Assert
            Assert.NotNull(response);
            var responseObj = JsonSerializer.Deserialize<JsonElement>(response);
            Assert.True(responseObj.GetProperty("jsonrpc").GetString() == "2.0");
            Assert.False(responseObj.TryGetProperty("error", out _));
        }
        
        [Fact]
        public async Task ParseToolsCallRequest_WithTypeText_Succeeds()
        {
            // Arrange
            var request = new
            {
                jsonrpc = "2.0",
                method = "tools/call",
                id = 3,
                @params = new
                {
                    name = "type_text",
                    arguments = new { text = "Hello World" }
                }
            };
            
            var json = JsonSerializer.Serialize(request);
            
            // Act
            var response = await _server.HandleRequest(json);
            
            // Assert
            Assert.NotNull(response);
            var responseObj = JsonSerializer.Deserialize<JsonElement>(response);
            Assert.True(responseObj.GetProperty("jsonrpc").GetString() == "2.0");
        }
        
        [Fact]
        public async Task InvalidJsonRpcRequest_ReturnsParseError()
        {
            // Arrange
            var malformedJson = "{ invalid json }";
            
            // Act
            var response = await _server.HandleRequest(malformedJson);
            
            // Assert
            Assert.NotNull(response);
            var responseObj = JsonSerializer.Deserialize<JsonElement>(response);
            Assert.True(responseObj.TryGetProperty("error", out var error));
            var errorCode = error.GetProperty("code").GetInt32();
            Assert.Equal(-32700, errorCode); // Parse error
        }
        
        [Fact]
        public async Task UnknownMethod_ReturnsMethodNotFound()
        {
            // Arrange
            var request = new
            {
                jsonrpc = "2.0",
                method = "unknown/method",
                id = 4
            };
            
            var json = JsonSerializer.Serialize(request);
            
            // Act
            var response = await _server.HandleRequest(json);
            
            // Assert
            Assert.NotNull(response);
            var responseObj = JsonSerializer.Deserialize<JsonElement>(response);
            Assert.True(responseObj.TryGetProperty("error", out var error));
            var errorCode = error.GetProperty("code").GetInt32();
            Assert.Equal(-32601, errorCode); // Method not found
        }
        
        [Fact]
        public async Task RequestWithoutId_StillProcesses()
        {
            // Arrange - notification (no id)
            var request = new
            {
                jsonrpc = "2.0",
                method = "tools/list"
            };
            
            var json = JsonSerializer.Serialize(request);
            
            // Act
            var response = await _server.HandleRequest(json);
            
            // Assert
            // Notifications may not return a response, but server shouldn't crash
            // Response might be null or empty
        }
        
        [Fact]
        public async Task ToolsListRequest_ContainsExpectedFields()
        {
            // Arrange
            var request = new
            {
                jsonrpc = "2.0",
                method = "tools/list",
                id = 5
            };
            
            var json = JsonSerializer.Serialize(request);
            
            // Act
            var response = await _server.HandleRequest(json);
            
            // Assert
            Assert.NotNull(response);
            var responseObj = JsonSerializer.Deserialize<JsonElement>(response);
            Assert.True(responseObj.TryGetProperty("result", out var result));
            Assert.True(result.TryGetProperty("tools", out var tools));
            Assert.True(tools.ValueKind == JsonValueKind.Array);
        }
    }
}
