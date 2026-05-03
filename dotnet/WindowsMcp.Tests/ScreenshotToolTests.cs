"""Test suite for ScreenshotTool returning base64 PNG."""
using System;
using System.Threading.Tasks;
using Xunit;
using Moq;
using WindowsMcp.Tools;


namespace WindowsMcp.Tests
{
    public class ScreenshotToolTests
    {
        private readonly Mock<IScreenCapture> _screenCaptureMock;
        private readonly ScreenshotTool _screenshotTool;
        
        public ScreenshotToolTests()
        {
            _screenCaptureMock = new Mock<IScreenCapture>();
            _screenshotTool = new ScreenshotTool(_screenCaptureMock.Object);
        }


        [Fact]
        public async Task TakeScreenshot_ReturnsBase64EncodedPng()
        {
            // Arrange
            var pngData = GetSamplePngBytes();
            _screenCaptureMock.Setup(s => s.CaptureScreen())
                .ReturnsAsync(pngData);
            
            // Act
            var result = await _screenshotTool.TakeScreenshot();
            
            // Assert
            Assert.NotNull(result.ScreenshotUrl);
            Assert.StartsWith("data:image/png;base64,", result.ScreenshotUrl);
        }


        [Fact]
        public async Task TakeScreenshot_EncodesCorrectly()
        {
            // Arrange
            var expectedData = new byte[] { 137, 80, 78, 71 };  // PNG signature
            _screenCaptureMock.Setup(s => s.CaptureScreen())
                .ReturnsAsync(expectedData);
            
            // Act
            var result = await _screenshotTool.TakeScreenshot();
            
            // Assert
            var base64Part = result.ScreenshotUrl.Replace("data:image/png;base64,", "");
            var decoded = Convert.FromBase64String(base64Part);
            Assert.Equal(expectedData, decoded);
        }


        [Fact]
        public async Task TakeScreenshot_CallsCaptureScreen()
        {
            // Arrange
            _screenCaptureMock.Setup(s => s.CaptureScreen())
                .ReturnsAsync(GetSamplePngBytes());
            
            // Act
            await _screenshotTool.TakeScreenshot();
            
            // Assert
            _screenCaptureMock.Verify(s => s.CaptureScreen(), Times.Once);
        }


        [Fact]
        public async Task TakeScreenshot_ReturnsNonEmptyString()
        {
            // Arrange
            _screenCaptureMock.Setup(s => s.CaptureScreen())
                .ReturnsAsync(GetSamplePngBytes());
            
            // Act
            var result = await _screenshotTool.TakeScreenshot();
            
            // Assert
            Assert.NotNull(result.ScreenshotUrl);
            Assert.NotEmpty(result.ScreenshotUrl);
            Assert.True(result.ScreenshotUrl.Length > 30);  // At least header + minimal data
        }


        [Fact]
        public async Task TakeScreenshot_WithLargeImage_EncodesCorrectly()
        {
            // Arrange
            var largeImageData = new byte[1024 * 1024];  // 1MB
            Array.Fill(largeImageData, (byte)255);
            _screenCaptureMock.Setup(s => s.CaptureScreen())
                .ReturnsAsync(largeImageData);
            
            // Act
            var result = await _screenshotTool.TakeScreenshot();
            
            // Assert
            Assert.StartsWith("data:image/png;base64,", result.ScreenshotUrl);
            var base64Part = result.ScreenshotUrl.Replace("data:image/png;base64,", "");
            Assert.NotEmpty(base64Part);
        }


        [Fact]
        public async Task TakeScreenshot_WithSmallImage_EncodesCorrectly()
        {
            // Arrange
            var smallImageData = new byte[] { 137, 80, 78, 71, 13, 10, 26, 10 };  // PNG header only
            _screenCaptureMock.Setup(s => s.CaptureScreen())
                .ReturnsAsync(smallImageData);
            
            // Act
            var result = await _screenshotTool.TakeScreenshot();
            
            // Assert
            Assert.StartsWith("data:image/png;base64,", result.ScreenshotUrl);
        }


        [Fact]
        public async Task TakeScreenshot_ReturnsValidDataUrl()
        {
            // Arrange
            _screenCaptureMock.Setup(s => s.CaptureScreen())
                .ReturnsAsync(GetSamplePngBytes());
            
            // Act
            var result = await _screenshotTool.TakeScreenshot();
            
            // Assert
            Assert.True(result.ScreenshotUrl.StartsWith("data:image/png;base64,"));
            Assert.False(result.ScreenshotUrl.Contains("\n"));  // No line breaks in data URL
            Assert.False(result.ScreenshotUrl.Contains(" "));   // No spaces in base64
        }


        [Fact]
        public async Task TakeScreenshot_MultipleCallsReturnDifferentData()
        {
            // Arrange
            var data1 = GetSamplePngBytes();
            var data2 = GetSamplePngBytes();
            data2[100] = 255;  // Modify one byte
            
            var callCount = 0;
            _screenCaptureMock.Setup(s => s.CaptureScreen())
                .Returns(() => Task.FromResult(callCount++ == 0 ? data1 : data2));
            
            // Act
            var result1 = await _screenshotTool.TakeScreenshot();
            var result2 = await _screenshotTool.TakeScreenshot();
            
            // Assert
            Assert.NotEqual(result1.ScreenshotUrl, result2.ScreenshotUrl);
        }


        [Fact]
        public async Task TakeScreenshot_ContainsTimestamp()
        {
            // Arrange
            _screenCaptureMock.Setup(s => s.CaptureScreen())
                .ReturnsAsync(GetSamplePngBytes());
            
            // Act
            var result = await _screenshotTool.TakeScreenshot();
            
            // Assert
            Assert.NotNull(result.Timestamp);
            Assert.True(result.Timestamp > DateTime.MinValue);
        }


        [Fact]
        public async Task TakeScreenshot_WithDimensions_ReturnsCorrectly()
        {
            // Arrange
            _screenCaptureMock.Setup(s => s.CaptureScreen())
                .ReturnsAsync(GetSamplePngBytes());
            
            // Act
            var result = await _screenshotTool.TakeScreenshot();
            
            // Assert
            Assert.NotNull(result);
            Assert.True(result.Width > 0);
            Assert.True(result.Height > 0);
        }


        [Fact]
        public async Task TakeScreenshot_ReturnsSuccessStatus()
        {
            // Arrange
            _screenCaptureMock.Setup(s => s.CaptureScreen())
                .ReturnsAsync(GetSamplePngBytes());
            
            // Act
            var result = await _screenshotTool.TakeScreenshot();
            
            // Assert
            Assert.Equal("success", result.Status);
        }


        [Fact]
        public async Task TakeScreenshot_WhenCaptureThrows_HandlesException()
        {
            // Arrange
            _screenCaptureMock.Setup(s => s.CaptureScreen())
                .ThrowsAsync(new InvalidOperationException("Screen capture failed"));
            
            // Act & Assert
            await Assert.ThrowsAsync<InvalidOperationException>(() => _screenshotTool.TakeScreenshot());
        }


        [Fact]
        public async Task TakeScreenshot_WithNullData_HandlesGracefully()
        {
            // Arrange
            _screenCaptureMock.Setup(s => s.CaptureScreen())
                .ReturnsAsync((byte[])null);
            
            // Act & Assert
            // Should either return empty result or throw
            try
            {
                var result = await _screenshotTool.TakeScreenshot();
                Assert.NotNull(result);
            }
            catch (ArgumentNullException)
            {
                Assert.True(true);  // Expected behavior
            }
        }


        [Fact]
        public async Task TakeScreenshot_WithEmptyData_HandlesGracefully()
        {
            // Arrange
            _screenCaptureMock.Setup(s => s.CaptureScreen())
                .ReturnsAsync(new byte[] { });
            
            // Act
            var result = await _screenshotTool.TakeScreenshot();
            
            // Assert
            Assert.NotNull(result);
            // Should have data URL format even for empty image
            Assert.StartsWith("data:image/png;base64,", result.ScreenshotUrl);
        }


        [Fact]
        public async Task TakeScreenshot_ConcurrentCalls_AllSucceed()
        {
            // Arrange
            _screenCaptureMock.Setup(s => s.CaptureScreen())
                .ReturnsAsync(GetSamplePngBytes());
            
            // Act
            var tasks = new Task<ScreenshotResult>[5];
            for (int i = 0; i < 5; i++)
            {
                tasks[i] = _screenshotTool.TakeScreenshot();
            }
            var results = await Task.WhenAll(tasks);
            
            // Assert
            Assert.Equal(5, results.Length);
            foreach (var result in results)
            {
                Assert.NotNull(result.ScreenshotUrl);
                Assert.StartsWith("data:image/png;base64,", result.ScreenshotUrl);
            }
        }


        private byte[] GetSamplePngBytes()
        {
            // Return a minimal valid PNG (8x8 1-bit palette PNG)
            return new byte[]
            {
                137, 80, 78, 71, 13, 10, 26, 10,                          // PNG signature
                0, 0, 0, 13,                                               // IHDR chunk length
                73, 72, 68, 82,                                            // IHDR
                0, 0, 0, 8, 0, 0, 0, 8, 1, 0, 0, 0, 0,                   // Width=8, Height=8, 1-bit
                147, 41, 92, 201,                                          // CRC
            };
        }
    }
}
