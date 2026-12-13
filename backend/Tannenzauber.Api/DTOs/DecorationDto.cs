namespace Tannenzauber.Api.DTOs;

public class DecorationDto
{
    public string Type { get; set; } = string.Empty;

    public string Color { get; set; } = string.Empty;

    public double PositionX { get; set; }

    public double PositionY { get; set; }

    public double Scale { get; set; } = 1.0;

    public double Rotation { get; set; }

    public bool IsEnabled { get; set; } = true;
}