using Microsoft.EntityFrameworkCore;
using Tannenzauber.Api.Models;

namespace Tannenzauber.Api.Data;

public static class FortuneSeeder
{
    public static async Task SeedAsync(ApplicationDbContext context)
    {
        if (await context.Fortunes.AnyAsync())
        {
            return;
        }

        var fortunes = new List<Fortune>
        {
            new() { Text = "Im neuen Jahr wirst du Champagner auf den Champs-Élysées trinken." },

            new() { Text = "Du wirst einen Flug buchen, bevor dein Verstand widersprechen kann." },

            new() { Text = "Trau dich, Ja zu etwas Neuem zu sagen, und im neuen Jahr werden all deine Träume wahr." },

            new() { Text = "Du wirst in Italien Pasta essen und dabei sämtliche Kalorien vergessen." },

            new() { Text = "Dein Kontostand wird dich endlich positiv überraschen." },

            new() { Text = "Du wirst einen Sonnenaufgang an einem Ort erleben, den du heute noch nicht kennst." },

            new() { Text = "Eine spontane Entscheidung wird zur besten Geschichte des Jahres." },

            new() { Text = "Du wirst unter den Sternen tanzen, ohne dich darum zu kümmern, wer zusieht." },

            new() { Text = "Dein Koffer wird öfter unterwegs sein als dein Staubsauger." },

            new() { Text = "Du wirst jemanden treffen, mit dem selbst ein verpasster Zug zum Abenteuer wird." },

            new() { Text = "Ein gewöhnlicher Dienstag wird sich plötzlich wie eine Szene aus einem wunderschönen Film anfühlen." },

            new() { Text = "Du wirst etwas Verrücktes tun und es keine Sekunde bereuen." },

            new() { Text = "Dein größtes Problem an einem Sommertag wird die Wahl zwischen Meer und Pool sein." },

            new() { Text = "Du wirst dich in einer fremden Stadt verirren und dabei etwas Wunderbares entdecken." },

            new() { Text = "Du wirst eine Nachricht erhalten, nach der du vor Freude durch die Wohnung tanzt." },

            new() { Text = "Im neuen Jahr wirst du auf einer Yacht in der Sonne liegen und feststellen, dass du für dieses Leben wie geschaffen bist." },

            new() { Text = "Du wirst mit Meerblick frühstücken, während andere ihre E-Mails beantworten." },

            new() { Text = "Im neuen Jahr wirst du dir einen Traum erfüllen, den du bisher immer auf „irgendwann“ verschoben hast." },

            new() { Text = "Du wirst etwas kaufen, das völlig unvernünftig ist und dich unglaublich glücklich macht." },

            new() { Text = "Das Schicksal hat deinen Wunsch bereits auf die To-do-Liste gesetzt. Mit höchster Priorität." },

            new() { Text = "Du wirst an einem Strand liegen und dich fragen, warum du nicht schon früher hierhergekommen bist." },

            new() { Text = "Dein Reisepass wird mehr zu erzählen haben als dein Kalender." },

            new() { Text = "Du wirst in einem kleinen Café sitzen und plötzlich merken, dass das Leben ziemlich schön ist." },

            new() { Text = "Du wirst eine Einladung bekommen, bei der du unbedingt Ja sagen solltest." },

            new() { Text = "Das neue Jahr wird dir mindestens eine Geschichte schenken, die mit „Du wirst mir das nicht glauben …“ beginnt." }
        };

        context.Fortunes.AddRange(fortunes);

        await context.SaveChangesAsync();
    }
}