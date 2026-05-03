using Xunit;
using Moq;
using System.Drawing;
using WindowsMcp.Tools;
using WindowsMcp.Core;


namespace WindowsMcp.Tests.UnitTests
{
    public class ScreenshotToolTests
    {
        private readonly Mock<IScreenCaptureService> _mockScreenCapture;
        private readonly ScreenshotTool _screenshotTool;
        
        public ScreenshotToolTests()
        {
            _mockScreenCapture = new Mock<IScreenCaptureService>();
            _screenshotTool = new ScreenshotTool(_mockScreenCapture.Object);
        }
        
        [Fact]
        public async Task TakeScreenshot_ReturnsBase64String()
        {
            // Arrange
            var mockBitmap = new Bitmap(100, 100);
            _mockScreenCapture.Setup(s => s.CaptureScreen())
                .ReturnsAsync(mockBitmap);
            
            // Act
            var result = await _screenshotTool.TakeScreenshot();
            
            // Assert
            Assert.NotNull(result);
            Assert.NotEmpty(result);
            // Base64 strings contain only valid characters
            Assert.Matches(@"^[A-Za-z0-9+/=]+$", result);
        }
        
        [Fact]
        public async Task TakeScreenshot_ReturnsBase64EncodedPng()
        {
            // Arrange
            var mockBitmap = new Bitmap(100, 100);
            _mockScreenCapture.Setup(s => s.CaptureScreen())
                .ReturnsAsync(mockBitmap);
            
            // Act
            var result = await _screenshotTool.TakeScreenshot();
            
            // Assert
            Assert.NotNull(result);
            // Base64 PNG starts with iVBORw0KGgo when decoded
            Assert.StartsWith("iVBORw0KGgo", DecodeBase64ToString(result));
        }
        
        [Fact]
        public async Task TakeScreenshot_CallsScreenCaptureService()
        {
            // Arrange
            var mockBitmap = new Bitmap(100, 100);
            _mockScreenCapture.Setup(s => s.CaptureScreen())
                .ReturnsAsync(mockBitmap);
            
            // Act
            await _screenshotTool.TakeScreenshot();
            
            // Assert
            _mockScreenCapture.Verify(s => s.CaptureScreen(), Times.Once);
        }
        
        [Fact]
        public async Task TakeScreenshot_WithDifferentSizes_ProducesValidBase64()
        {
            // Arrange
            var sizes = new[] { (100, 100), (800, 600), (1920, 1080) };
            
            foreach (var (width, height) in sizes)
            {
                var mockBitmap = new Bitmap(width, height);
                _mockScreenCapture.Setup(s => s.CaptureScreen())
                    .ReturnsAsync(mockBitmap);
                
                // Act
                var result = await _screenshotTool.TakeScreenshot();
                
                // Assert
                Assert.NotNull(result);
                Assert.NotEmpty(result);
            }
        }
        
        [Fact]
        public async Task TakeScreenshot_Base64_HasValidLength()
        {
            // Arrange
            var mockBitmap = new Bitmap(200, 200);
            _mockScreenCapture.Setup(s => s.CaptureScreen())
                .ReturnsAsync(mockBitmap);
            
            // Act
            var result = await _screenshotTool.TakeScreenshot();
            
            // Assert
            Assert.NotNull(result);
            // Base64 length should be multiple of 4 (with padding)
            Assert.True(result.Length % 4 == 0, "Base64 string length should be multiple of 4");
        }
        
        [Fact]
        public async Task TakeScreenshot_ConsistentResults()
        {
            // Arrange
            var mockBitmap = new Bitmap(100, 100);
            _mockScreenCapture.Setup(s => s.CaptureScreen())
                .ReturnsAsync(mockBitmap);
            
            // Act
            var result1 = await _screenshotTool.TakeScreenshot();
            var result2 = await _screenshotTool.TakeScreenshot();
            
            // Assert
            Assert.Equal(result1, result2);
        }
        
        [Fact]
        public async Task TakeRegionScreenshot_ReturnsBase64()
        {
            // Arrange
            var mockBitmap = new Bitmap(50, 50);
            _mockScreenCapture.Setup(s => s.CaptureRegion(It.IsAny<int>(), It.IsAny<int>(), It.IsAny<int>(), It.IsAny<int>()))
                .ReturnsAsync(mockBitmap);
            
            // Act
            var result = await _screenshotTool.TakeRegionScreenshot(0, 0, 100, 100);
            
            // Assert
            Assert.NotNull(result);
            Assert.NotEmpty(result);
            Assert.Matches(@"^[A-Za-z0-9+/=]+$", result);
        }
        
        [Fact]
        public async Task TakeRegionScreenshot_CallsWithCorrectCoordinates()
        {
            // Arrange
            var mockBitmap = new Bitmap(50, 50);
            var x = 10;
            var y = 20;
            var width = 100;
            var height = 150;
            
            _mockScreenCapture.Setup(s => s.CaptureRegion(x, y, width, height))
                .ReturnsAsync(mockBitmap);
            
            // Act
            await _screenshotTool.TakeRegionScreenshot(x, y, width, height);
            
            // Assert
            _mockScreenCapture.Verify(
                s => s.CaptureRegion(x, y, width, height),
                Times.Once
            );
        }
        
        [Fact]
        public async Task TakeScreenshot_NullBitmap_HandlesGracefully()
        {
            // Arrange
            _mockScreenCapture.Setup(s => s.CaptureScreen())
                .ReturnsAsync((Bitmap)null);
            
            // Act & Assert
            // Should either throw or handle gracefully
            try
            {
                await _screenshotTool.TakeScreenshot();
            }
            catch (ArgumentNullException)
            {
                // Expected
            }
        }
        
        // Helper method
        private string DecodeBase64ToString(string base64)
        {
            try
            {
                byte[] data = Convert.FromBase64String(base64);
                return System.Text.Encoding.UTF8.GetString(data, 0, Math.Min(12, data.Length));
            }
            catch
            {
                return "";
            }
        }
    }
    
    public interface IScreenCaptureService
    {
        Task<Bitmap> CaptureScreen();
        Task<Bitmap> CaptureRegion(int x, int y, int width, int height);
    }
}
