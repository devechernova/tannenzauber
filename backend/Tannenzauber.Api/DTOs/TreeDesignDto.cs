namespace Tannenzauber.Api.DTOs;

public class TreeDesignDto
{
    public int Id { get; set; }

    public string Name { get; set; } = string.Empty;

    public string TreeType { get; set; } = string.Empty;

    public DateTime CreatedAt { get; set; }

    public List<DecorationDto> Decorations { get; set; } = new();
}