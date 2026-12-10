namespace Tannenzauber.Api.Models;

public class TreeDesign
{
    public int Id { get; set; }

    public string Name { get; set; } = string.Empty;

    public string TreeType { get; set; } = string.Empty;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public ICollection<Decoration> Decorations { get; set; } = new List<Decoration>();

    public FortuneAssignment? FortuneAssignment { get; set; }
}