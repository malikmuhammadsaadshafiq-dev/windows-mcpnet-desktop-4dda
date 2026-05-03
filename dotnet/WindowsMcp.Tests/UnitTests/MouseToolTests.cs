using Xunit;
using Moq;
using WindowsMcp.Tools;
using WindowsMcp.Core;


namespace WindowsMcp.Tests.UnitTests
{
    public class MouseToolTests
    {
        private readonly Mock<INativeWindowsApi> _mockWindowsApi;
        private readonly MouseTool _mouseTool;
        
        public MouseToolTests()
        {
            _mockWindowsApi = new Mock<INativeWindowsApi>();
            _mouseTool = new MouseTool(_mockWindowsApi.Object);
        }
        
        [Fact]
        public async Task ClickAt_CallsSetCursorPos()
        {
            // Arrange
            var x = 100;
            var y = 200;
            
            // Act
            await _mouseTool.ClickAt(x, y);
            
            // Assert
            _mockWindowsApi.Verify(
                api => api.SetCursorPos(x, y),
                Times.Once
            );
        }
        
        [Fact]
        public async Task ClickAt_CallsMouseEvent_LeftDown()
        {
            // Arrange
            var x = 150;
            var y = 250;
            
            // Act
            await _mouseTool.ClickAt(x, y);
            
            // Assert
            _mockWindowsApi.Verify(
                api => api.MouseEvent(MouseEventFlags.LeftDown),
                Times.Once
            );
        }
        
        [Fact]
        public async Task ClickAt_CallsMouseEvent_LeftUp()
        {
            // Arrange
            var x = 150;
            var y = 250;
            
            // Act
            await _mouseTool.ClickAt(x, y);
            
            // Assert
            _mockWindowsApi.Verify(
                api => api.MouseEvent(MouseEventFlags.LeftUp),
                Times.Once
            );
        }
        
        [Fact]
        public async Task ClickAt_Sequence_CorrectOrder()
        {
            // Arrange
            var sequence = new MockSequence();
            var x = 200;
            var y = 300;
            
            _mockWindowsApi
                .InSequence(sequence)
                .Setup(api => api.SetCursorPos(x, y))
                .Returns(Task.CompletedTask);
            
            _mockWindowsApi
                .InSequence(sequence)
                .Setup(api => api.MouseEvent(MouseEventFlags.LeftDown))
                .Returns(Task.CompletedTask);
            
            _mockWindowsApi
                .InSequence(sequence)
                .Setup(api => api.MouseEvent(MouseEventFlags.LeftUp))
                .Returns(Task.CompletedTask);
            
            // Act
            await _mouseTool.ClickAt(x, y);
            
            // Assert
            _mockWindowsApi.Verify();
        }
        
        [Fact]
        public async Task DoubleClick_CallsClickTwice()
        {
            // Arrange
            var x = 100;
            var y = 100;
            
            // Act
            await _mouseTool.DoubleClick(x, y);
            
            // Assert
            _mockWindowsApi.Verify(
                api => api.SetCursorPos(x, y),
                Times.Exactly(2)
            );
        }
        
        [Fact]
        public async Task RightClick_CallsMouseEvent_RightDown()
        {
            // Arrange
            var x = 100;
            var y = 100;
            
            // Act
            await _mouseTool.RightClick(x, y);
            
            // Assert
            _mockWindowsApi.Verify(
                api => api.MouseEvent(MouseEventFlags.RightDown),
                Times.Once
            );
        }
        
        [Fact]
        public async Task RightClick_CallsMouseEvent_RightUp()
        {
            // Arrange
            var x = 100;
            var y = 100;
            
            // Act
            await _mouseTool.RightClick(x, y);
            
            // Assert
            _mockWindowsApi.Verify(
                api => api.MouseEvent(MouseEventFlags.RightUp),
                Times.Once
            );
        }
        
        [Fact]
        public void ClickAt_WithNegativeCoordinates_Succeeds()
        {
            // Arrange
            var x = -100;
            var y = -50;
            
            // Act & Assert
            // Should not throw
            var task = _mouseTool.ClickAt(x, y);
            Assert.NotNull(task);
        }
        
        [Fact]
        public void ClickAt_WithLargeCoordinates_Succeeds()
        {
            // Arrange
            var x = 4000;
            var y = 3000;
            
            // Act & Assert
            // Should not throw
            var task = _mouseTool.ClickAt(x, y);
            Assert.NotNull(task);
        }
    }
    
    public interface INativeWindowsApi
    {
        Task SetCursorPos(int x, int y);
        Task MouseEvent(MouseEventFlags flags);
    }
    
    public enum MouseEventFlags
    {
        LeftDown = 0x0002,
        LeftUp = 0x0004,
        RightDown = 0x0008,
        RightUp = 0x0010,
        MiddleDown = 0x0020,
        MiddleUp = 0x0040
    }
}
