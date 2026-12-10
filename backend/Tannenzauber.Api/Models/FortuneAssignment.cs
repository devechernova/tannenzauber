namespace Tannenzauber.Api.Models;

public class FortuneAssignment
{
    public int Id { get; set; }

    public int TreeDesignId { get; set; }

    public TreeDesign TreeDesign { get; set; } = null!;

    public int FortuneId { get; set; }

    public Fortune Fortune { get; set; } = null!;

    public DateTime AssignedAt { get; set; } = DateTime.UtcNow;

    public DateTime? RevealedAt { get; set; }
}