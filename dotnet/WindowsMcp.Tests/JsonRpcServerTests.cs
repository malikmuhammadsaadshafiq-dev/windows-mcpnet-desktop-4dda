"""Test suite for JSON-RPC Server parsing."""
using System;
using System.Text.Json;
using System.Threading.Tasks;
using Xunit;
using WindowsMcp.Server;
using Moq;


namespace WindowsMcp.Tests
{
    public class JsonRpcServerTests
    {
        private readonly JsonRpcServer _server;
        
        public JsonRpcServerTests()
        {
            _server = new JsonRpcServer();
        }


        [Fact]
        public void ParseRequest_WithValidToolsListRequest_ReturnsCorrectStructure()
        {
            // Arrange
            var jsonRequest = @"{
                ""jsonrpc"": ""2.0"",
                ""id"": 1,
                ""method"": ""tools/list"",
                ""params"": {}
            }";
            
            // Act
            var request = _server.ParseRequest(jsonRequest);
            
            // Assert
            Assert.NotNull(request);
            Assert.Equal("2.0", request.JsonRpc);
            Assert.Equal(1, request.Id);
            Assert.Equal("tools/list", request.Method);
        }


        [Fact]
        public void ParseRequest_WithToolsCallRequest_ReturnsCorrectMethod()
        {
            // Arrange
            var jsonRequest = @"{
                ""jsonrpc"": ""2.0"",
                ""id"": 2,
                ""method"": ""tools/call"",
                ""params"": {
                    ""name"": ""click_at"",
                    ""arguments"": {
                        ""x"": 100,
                        ""y"": 200
                    }
                }
            }";
            
            // Act
            var request = _server.ParseRequest(jsonRequest);
            
            // Assert
            Assert.NotNull(request);
            Assert.Equal("tools/call", request.Method);
            Assert.Equal("click_at", request.Params["name"]);
        }


        [Fact]
        public void ParseRequest_WithMissingJsonRpcVersion_ThrowsException()
        {
            // Arrange
            var jsonRequest = @"{
                ""id"": 1,
                ""method"": ""tools/list"",
                ""params"": {}
            }";
            
            // Act & Assert
            Assert.Throws<JsonException>(() => _server.ParseRequest(jsonRequest));
        }


        [Fact]
        public void ParseRequest_WithMissingMethod_ThrowsException()
        {
            // Arrange
            var jsonRequest = @"{
                ""jsonrpc"": ""2.0"",
                ""id"": 1,
                ""params"": {}
            }";
            
            // Act & Assert
            Assert.Throws<JsonException>(() => _server.ParseRequest(jsonRequest));
        }


        [Fact]
        public void ParseRequest_WithInvalidJson_ThrowsException()
        {
            // Arrange
            var invalidJson = @"{ invalid json }";
            
            // Act & Assert
            Assert.Throws<JsonException>(() => _server.ParseRequest(invalidJson));
        }


        [Fact]
        public void FormatResponse_WithSuccessResult_ReturnsValidJsonRpc()
        {
            // Arrange
            var result = new { status = "success", screenshot = "base64data..." };
            var requestId = 1;
            
            // Act
            var jsonResponse = _server.FormatResponse(requestId, result);
            
            // Assert
            Assert.Contains("\"jsonrpc\":\"2.0\"", jsonResponse);
            Assert.Contains("\"id\":1", jsonResponse);
            Assert.Contains("\"result\"", jsonResponse);
            Assert.DoesNotContain("\"error\"", jsonResponse);
        }


        [Fact]
        public void FormatResponse_WithError_ReturnsErrorInResponse()
        {
            // Arrange
            var error = "Tool not found";
            var requestId = 1;
            
            // Act
            var jsonResponse = _server.FormatResponse(requestId, error, isError: true);
            
            // Assert
            Assert.Contains("\"error\"", jsonResponse);
            Assert.Contains(error, jsonResponse);
            Assert.Contains("\"jsonrpc\":\"2.0\"", jsonResponse);
        }


        [Fact]
        public void ParseRequest_WithComplexParameters_ParsesCorrectly()
        {
            // Arrange
            var jsonRequest = @"{
                ""jsonrpc"": ""2.0"",
                ""id"": 3,
                ""method"": ""tools/call"",
                ""params"": {
                    ""name"": ""type_text"",
                    ""arguments"": {
                        ""text"": ""Hello World!"",
                        ""delay"": 100
                    }
                }
            }";
            
            // Act
            var request = _server.ParseRequest(jsonRequest);
            var args = request.Params["arguments"];
            
            // Assert
            Assert.Equal("Hello World!", args["text"]);
            Assert.Equal(100, args["delay"]);
        }


        [Fact]
        public void ParseRequest_WithoutId_StillParses()
        {
            // Arrange
            var jsonRequest = @"{
                ""jsonrpc"": ""2.0"",
                ""method"": ""tools/list"",
                ""params"": {}
            }";
            
            // Act
            var request = _server.ParseRequest(jsonRequest);
            
            // Assert
            Assert.NotNull(request);
            Assert.Null(request.Id);
        }


        [Fact]
        public async Task HandleRequest_WithToolsList_ReturnsToolsList()
        {
            // Arrange
            var jsonRequest = @"{
                ""jsonrpc"": ""2.0"",
                ""id"": 1,
                ""method"": ""tools/list"",
                ""params"": {}
            }";
            
            // Act
            var response = await _server.HandleRequest(jsonRequest);
            
            // Assert
            Assert.NotNull(response);
            Assert.Contains("click_at", response);
            Assert.Contains("type_text", response);
            Assert.Contains("screenshot", response);
        }


        [Fact]
        public void ValidateRequest_WithValidRequest_ReturnsTrue()
        {
            // Arrange
            var jsonRequest = @"{
                ""jsonrpc"": ""2.0"",
                ""id"": 1,
                ""method"": ""tools/list"",
                ""params"": {}
            }";
            
            // Act
            var isValid = _server.ValidateRequest(jsonRequest);
            
            // Assert
            Assert.True(isValid);
        }


        [Fact]
        public void ValidateRequest_WithInvalidRequest_ReturnsFalse()
        {
            // Arrange
            var invalidRequest = "not valid json";
            
            // Act
            var isValid = _server.ValidateRequest(invalidRequest);
            
            // Assert
            Assert.False(isValid);
        }
    }
}
