using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Tannenzauber.Api.Migrations
{
    /// <inheritdoc />
    public partial class AddDecorationIsEnabled : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<bool>(
                name: "IsEnabled",
                table: "Decorations",
                type: "INTEGER",
                nullable: false,
                defaultValue: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "IsEnabled",
                table: "Decorations");
        }
    }
}
