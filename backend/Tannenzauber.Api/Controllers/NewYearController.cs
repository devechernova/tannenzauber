using Microsoft.AspNetCore.Mvc;

namespace Tannenzauber.Api.Controllers;

[ApiController]
[Route("api/new-year")]
public class NewYearController : ControllerBase
{
    private readonly IConfiguration _configuration;

    public NewYearController(IConfiguration configuration)
    {
        _configuration = configuration;
    }

    [HttpGet]
    public IActionResult GetNewYear()
    {
        var availableAt = _configuration
            .GetValue<DateTimeOffset>("NewYear:FortuneAvailableAt");

        var serverTime = DateTimeOffset.UtcNow;

        return Ok(new
        {
            serverTime = serverTime.UtcDateTime,
            availableAt = availableAt.UtcDateTime,
            isNewYear = serverTime >= availableAt
        });
    }
}