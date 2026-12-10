namespace Tannenzauber.Api.DTOs;

public class FortuneDto
{
    public bool IsAvailable { get; set; }

    public bool IsRevealed { get; set; }

    public DateTime AvailableAt { get; set; }

    public DateTime? RevealedAt { get; set; }

    public string? Text { get; set; }
}