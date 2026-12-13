namespace Tannenzauber.Api.Models;

public class Decoration
{
    public int Id { get; set; }

    public string Type { get; set; } = string.Empty;

    public string Color { get; set; } = string.Empty;

    public double PositionX { get; set; }

    public double PositionY { get; set; }

    public double Scale { get; set; } = 1.0;

    public double Rotation { get; set; }

    public bool IsEnabled { get; set; } = true;

    public int TreeDesignId { get; set; }

    public TreeDesign TreeDesign { get; set; } = null!;
}