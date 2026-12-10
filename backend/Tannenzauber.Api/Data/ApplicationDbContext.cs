using Microsoft.EntityFrameworkCore;
using Tannenzauber.Api.Models;

namespace Tannenzauber.Api.Data;

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(
        DbContextOptions<ApplicationDbContext> options)
        : base(options)
    {
    }

    public DbSet<TreeDesign> TreeDesigns { get; set; }
    public DbSet<Decoration> Decorations { get; set; }
    public DbSet<Fortune> Fortunes { get; set; }
    public DbSet<FortuneAssignment> FortuneAssignments { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<TreeDesign>()
            .HasMany(t => t.Decorations)
            .WithOne(d => d.TreeDesign)
            .HasForeignKey(d => d.TreeDesignId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<TreeDesign>()
            .HasOne(t => t.FortuneAssignment)
            .WithOne(f => f.TreeDesign)
            .HasForeignKey<FortuneAssignment>(f => f.TreeDesignId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<FortuneAssignment>()
            .HasOne(f => f.Fortune)
            .WithMany()
            .HasForeignKey(f => f.FortuneId)
            .OnDelete(DeleteBehavior.Restrict);
    }
}