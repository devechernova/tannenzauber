using System.ComponentModel.DataAnnotations;

namespace Tannenzauber.Api.DTOs;

public class UpdateTreeDesignDto
{
    [Required(ErrorMessage = "Bitte gib deinem Weihnachtsbaum einen Namen.")]
    [StringLength(100, ErrorMessage = "Der Name darf maximal 100 Zeichen lang sein.")]
    public string Name { get; set; } = string.Empty;


    [Required(ErrorMessage = "Bitte wähle einen Weihnachtsbaumtyp aus.")]
    [AllowedValues("Kugelige", "Elegante", "Wilde", "Verschneite",
     ErrorMessage = "Der ausgewählte Weihnachtsbaumtyp ist ungültig.")]
    public string TreeType { get; set; } = string.Empty;

    public List<DecorationDto> Decorations { get; set; } = new();
}