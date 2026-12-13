using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Tannenzauber.Api.Data;
using Tannenzauber.Api.DTOs;
using Tannenzauber.Api.Models;

namespace Tannenzauber.Api.Controllers;

[ApiController]
[Route("api/tree-designs")]
public class TreeDesignsController : ControllerBase
{
    private readonly ApplicationDbContext _context;
    private readonly IConfiguration _configuration;

    public TreeDesignsController(
        ApplicationDbContext context,
        IConfiguration configuration)
    {
        _context = context;
        _configuration = configuration;
    }

    private DateTimeOffset FortuneAvailableAt =>
        _configuration.GetValue<DateTimeOffset>(
            "NewYear:FortuneAvailableAt");

    [HttpGet]
    public async Task<ActionResult<List<TreeDesignDto>>> GetAll()
    {
        var designs = await _context.TreeDesigns
            .AsNoTracking()
            .Select(t => new TreeDesignDto
            {
                Id = t.Id,
                Name = t.Name,
                TreeType = t.TreeType,
                CreatedAt = t.CreatedAt,
                Decorations = t.Decorations.Select(d => new DecorationDto
                {
                    Type = d.Type,
                    Color = d.Color,
                    PositionX = d.PositionX,
                    PositionY = d.PositionY,
                    Scale = d.Scale,
                    Rotation = d.Rotation,
                    IsEnabled = d.IsEnabled
                }).ToList()
            })
            .ToListAsync();

        return Ok(designs);
    }
    [HttpGet("{id}")]
    public async Task<ActionResult<TreeDesignDto>> GetById(int id)
    {
        var design = await _context.TreeDesigns
            .AsNoTracking()
            .Where(t => t.Id == id)
            .Select(t => new TreeDesignDto
            {
                Id = t.Id,
                Name = t.Name,
                TreeType = t.TreeType,
                CreatedAt = t.CreatedAt,
                Decorations = t.Decorations.Select(d => new DecorationDto
                {
                    Type = d.Type,
                    Color = d.Color,
                    PositionX = d.PositionX,
                    PositionY = d.PositionY,
                    Scale = d.Scale,
                    Rotation = d.Rotation,
                    IsEnabled = d.IsEnabled
                }).ToList()
            })
            .FirstOrDefaultAsync();

        if (design == null)
        {
            return NotFound();
        }

        return Ok(design);
    }
    [HttpPost]
    public async Task<ActionResult<TreeDesignDto>> Create(
    CreateTreeDesignDto dto)
    {
        var fortuneIds = await _context.Fortunes
            .Select(f => f.Id)
            .ToListAsync();

        if (fortuneIds.Count == 0)
        {
            return Problem("No fortunes available.");
        }

        var randomFortuneId = fortuneIds[
            Random.Shared.Next(fortuneIds.Count)];

        var design = new TreeDesign
        {
            Name = dto.Name,
            TreeType = dto.TreeType,
            CreatedAt = DateTime.UtcNow,

            Decorations = dto.Decorations.Select(d => new Decoration
            {
                Type = d.Type,
                Color = d.Color,
                PositionX = d.PositionX,
                PositionY = d.PositionY,
                Scale = d.Scale,
                Rotation = d.Rotation,
                IsEnabled = d.IsEnabled
            }).ToList(),

            FortuneAssignment = new FortuneAssignment
            {
                FortuneId = randomFortuneId,
                AssignedAt = DateTime.UtcNow
            }
        };

        _context.TreeDesigns.Add(design);

        await _context.SaveChangesAsync();

        var result = new TreeDesignDto
        {
            Id = design.Id,
            Name = design.Name,
            TreeType = design.TreeType,
            CreatedAt = design.CreatedAt,
            Decorations = dto.Decorations
        };

        return CreatedAtAction(
            nameof(GetById),
            new { id = design.Id },
            result);
    }
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(
        int id, UpdateTreeDesignDto dto)
    {
        var design = await _context.TreeDesigns
            .Include(t => t.Decorations)
            .FirstOrDefaultAsync(t => t.Id == id);

        if (design == null)
        {
            return NotFound();
        }

        design.Name = dto.Name;
        design.TreeType = dto.TreeType;

        _context.Decorations.RemoveRange(design.Decorations);

        design.Decorations = dto.Decorations.Select(d => new Decoration
        {
            Type = d.Type,
            Color = d.Color,
            PositionX = d.PositionX,
            PositionY = d.PositionY,
            Scale = d.Scale,
            Rotation = d.Rotation,
            IsEnabled = d.IsEnabled
        }).ToList();

        await _context.SaveChangesAsync();

        return NoContent();
    }
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var design = await _context.TreeDesigns
            .FindAsync(id);

        if (design == null)
        {
            return NotFound();
        }

        _context.TreeDesigns.Remove(design);

        await _context.SaveChangesAsync();

        return NoContent();
    }
    [HttpGet("{id}/fortune")]
    public async Task<ActionResult<FortuneDto>> GetFortune(int id)
    {
        var assignment = await _context.FortuneAssignments
            .AsNoTracking()
            .Include(f => f.Fortune)
            .FirstOrDefaultAsync(f => f.TreeDesignId == id);

        if (assignment == null)
        {
            return NotFound();
        }

        var availableAt = FortuneAvailableAt;

        var isRevealed = assignment.RevealedAt.HasValue;
        var isAvailable = isRevealed ||
            DateTimeOffset.UtcNow >= availableAt;

        var result = new FortuneDto
        {
            IsAvailable = isAvailable,
            IsRevealed = isRevealed,
            AvailableAt = availableAt.UtcDateTime,
            RevealedAt = assignment.RevealedAt.HasValue
    ? DateTime.SpecifyKind(assignment.RevealedAt.Value, DateTimeKind.Utc)
    : null,
            Text = isRevealed ? assignment.Fortune.Text : null
        };

        return Ok(result);
    }
    [HttpPost("{id}/fortune/reveal")]
    public async Task<ActionResult<FortuneDto>> RevealFortune(int id)
    {
        var assignment = await _context.FortuneAssignments
            .Include(f => f.Fortune)
            .FirstOrDefaultAsync(f => f.TreeDesignId == id);

        if (assignment == null)
        {
            return NotFound();
        }

        var availableAt = FortuneAvailableAt;
        var now = DateTimeOffset.UtcNow;

        if (!assignment.RevealedAt.HasValue)
        {
            if (now < availableAt)
            {
                return Conflict("Nur noch ein bisschen Geduld! Warte bis Mitternacht – dann wird dein Geheimnis gelüftet.");
            }

            assignment.RevealedAt = now.UtcDateTime;

            await _context.SaveChangesAsync();
        }

        var result = new FortuneDto
        {
            IsAvailable = true,
            IsRevealed = true,
            AvailableAt = availableAt.UtcDateTime,
            RevealedAt = assignment.RevealedAt.HasValue
    ? DateTime.SpecifyKind(assignment.RevealedAt.Value, DateTimeKind.Utc)
    : null,
            Text = assignment.Fortune.Text
        };

        return Ok(result);
    }
}
