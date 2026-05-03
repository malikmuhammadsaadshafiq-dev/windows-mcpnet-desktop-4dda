"""Test suite for MouseTool.ClickAt with user32 mocking."""
using System;
using System.Runtime.InteropServices;
using System.Threading.Tasks;
using Xunit;
using Moq;
using WindowsMcp.Tools;


namespace WindowsMcp.Tests
{
    public class MouseToolTests
    {
        private readonly Mock<IUser32Interop> _user32Mock;
        private readonly MouseTool _mouseTool;
        
        public MouseToolTests()
        {
            _user32Mock = new Mock<IUser32Interop>();
            _mouseTool = new MouseTool(_user32Mock.Object);
        }


        [Fact]
        public async Task ClickAt_WithValidCoordinates_InvokesSetCursorPos()
        {
            // Arrange
            int x = 100, y = 200;
            
            // Act
            await _mouseTool.ClickAt(x, y);
            
            // Assert
            _user32Mock.Verify(u => u.SetCursorPos(x, y), Times.Once);
        }


        [Fact]
        public async Task ClickAt_WithValidCoordinates_InvokesMouseEvent()
        {
            // Arrange
            int x = 100, y = 200;
            const uint MOUSEEVENTF_LEFTDOWN = 0x0002;
            const uint MOUSEEVENTF_LEFTUP = 0x0004;
            
            // Act
            await _mouseTool.ClickAt(x, y);
            
            // Assert
            // Verify mouse down event
            _user32Mock.Verify(
                u => u.mouse_event(MOUSEEVENTF_LEFTDOWN, It.IsAny<uint>(), It.IsAny<uint>(), It.IsAny<uint>(), It.IsAny<IntPtr>()),
                Times.Once
            );
            
            // Verify mouse up event
            _user32Mock.Verify(
                u => u.mouse_event(MOUSEEVENTF_LEFTUP, It.IsAny<uint>(), It.IsAny<uint>(), It.IsAny<uint>(), It.IsAny<IntPtr>()),
                Times.Once
            );
        }


        [Fact]
        public async Task ClickAt_CallsSetCursorPosBeforeMouseEvent()
        {
            // Arrange
            int x = 150, y = 250;
            var callOrder = new System.Collections.Generic.List<string>();
            
            _user32Mock.Setup(u => u.SetCursorPos(It.IsAny<int>(), It.IsAny<int>()))
                .Callback(() => callOrder.Add("SetCursorPos"));
            
            _user32Mock.Setup(u => u.mouse_event(It.IsAny<uint>(), It.IsAny<uint>(), It.IsAny<uint>(), It.IsAny<uint>(), It.IsAny<IntPtr>()))
                .Callback(() => callOrder.Add("mouse_event"));
            
            // Act
            await _mouseTool.ClickAt(x, y);
            
            // Assert
            Assert.NotEmpty(callOrder);
            Assert.Equal("SetCursorPos", callOrder[0]);
            Assert.Contains("mouse_event", callOrder);
        }


        [Fact]
        public async Task ClickAt_WithZeroCoordinates_WorksCorrectly()
        {
            // Arrange
            int x = 0, y = 0;
            
            // Act
            await _mouseTool.ClickAt(x, y);
            
            // Assert
            _user32Mock.Verify(u => u.SetCursorPos(0, 0), Times.Once);
        }


        [Fact]
        public async Task ClickAt_WithLargeCoordinates_WorksCorrectly()
        {
            // Arrange
            int x = 3840, y = 2160;  // 4K resolution coordinates
            
            // Act
            await _mouseTool.ClickAt(x, y);
            
            // Assert
            _user32Mock.Verify(u => u.SetCursorPos(x, y), Times.Once);
        }


        [Fact]
        public async Task ClickAt_WithNegativeCoordinates_WorksCorrectly()
        {
            // Arrange
            int x = -100, y = -200;  // Multi-monitor setup
            
            // Act
            await _mouseTool.ClickAt(x, y);
            
            // Assert
            _user32Mock.Verify(u => u.SetCursorPos(x, y), Times.Once);
        }


        [Fact]
        public async Task ClickAt_ReturnsSuccessResult()
        {
            // Arrange
            int x = 100, y = 200;
            
            // Act
            var result = await _mouseTool.ClickAt(x, y);
            
            // Assert
            Assert.NotNull(result);
            Assert.Equal("success", result.Status);
            Assert.Contains("clicked", result.Message.ToLower());
        }


        [Fact]
        public async Task ClickAt_ReturnsCoordinatesInResult()
        {
            // Arrange
            int x = 123, y = 456;
            
            // Act
            var result = await _mouseTool.ClickAt(x, y);
            
            // Assert
            Assert.Equal(x, result.X);
            Assert.Equal(y, result.Y);
        }


        [Fact]
        public async Task ClickAt_WithSetCursorPosFailure_HandlesGracefully()
        {
            // Arrange
            _user32Mock.Setup(u => u.SetCursorPos(It.IsAny<int>(), It.IsAny<int>()))
                .Returns(false);  // Simulates failure
            
            // Act
            var result = await _mouseTool.ClickAt(100, 200);
            
            // Assert
            // Should still attempt to continue or handle error
            Assert.NotNull(result);
        }


        [Fact]
        public async Task ClickAt_MultipleClicks_WorksCorrectly()
        {
            // Arrange & Act
            await _mouseTool.ClickAt(100, 100);
            await _mouseTool.ClickAt(200, 200);
            await _mouseTool.ClickAt(300, 300);
            
            // Assert
            _user32Mock.Verify(u => u.SetCursorPos(100, 100), Times.Once);
            _user32Mock.Verify(u => u.SetCursorPos(200, 200), Times.Once);
            _user32Mock.Verify(u => u.SetCursorPos(300, 300), Times.Once);
        }


        [Fact]
        public async Task ClickAt_DoesNotThrowException()
        {
            // Arrange, Act & Assert
            await _mouseTool.ClickAt(100, 200);
            // If we reach here, no exception was thrown
            Assert.True(true);
        }


        [Theory]
        [InlineData(0, 0)]
        [InlineData(100, 100)]
        [InlineData(1920, 1080)]
        [InlineData(-100, 100)]
        public async Task ClickAt_WithVariousCoordinates_AllWorkCorrectly(int x, int y)
        {
            // Act
            await _mouseTool.ClickAt(x, y);
            
            // Assert
            _user32Mock.Verify(u => u.SetCursorPos(x, y), Times.Once);
        }
    }
}
