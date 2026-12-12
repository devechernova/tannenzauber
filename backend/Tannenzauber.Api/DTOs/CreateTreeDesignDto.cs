using System.ComponentModel.DataAnnotations;

namespace Tannenzauber.Api.DTOs;

public class CreateTreeDesignDto
{
    [Required(ErrorMessage = "Bitte gib deinem Weihnachtsbaum einen Namen.")]
    [StringLength(100, ErrorMessage = "Der Name darf maximal 100 Zeichen lang sein.")]
    public string Name { get; set; } = string.Empty;

    public string TreeType { get; set; } = string.Empty;

    public List<DecorationDto> Decorations { get; set; } = new();
}
