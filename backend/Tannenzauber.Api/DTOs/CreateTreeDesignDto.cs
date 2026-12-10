namespace Tannenzauber.Api.DTOs;

public class CreateTreeDesignDto
{
    public string Name { get; set; } = string.Empty;

    public string TreeType { get; set; } = string.Empty;

    public List<DecorationDto> Decorations { get; set; } = new();
}