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

    public TreeDesignsController(ApplicationDbContext context)
    {
        _context = context;
    }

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
                    Rotation = d.Rotation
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
                    Rotation = d.Rotation
                }).ToList()
            })
            .FirstOrDefaultAsync();

        if (design == null)
        {
            return NotFound();
        }

        return Ok(design);
    }
}
