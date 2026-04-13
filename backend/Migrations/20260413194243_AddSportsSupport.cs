using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace BeachSportsApi.Migrations
{
    /// <inheritdoc />
    public partial class AddSportsSupport : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "SportType",
                table: "MatchGames");

            migrationBuilder.AddColumn<int>(
                name: "SportId",
                table: "SportGroups",
                type: "INTEGER",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.CreateTable(
                name: "Sports",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    Name = table.Column<string>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Sports", x => x.Id);
                });

            migrationBuilder.InsertData(
                table: "Sports",
                columns: new[] { "Id", "Name" },
                values: new object[,]
                {
                    { 1, "Vôlei" },
                    { 2, "Vôlei de Praia" },
                    { 3, "Padel" },
                    { 4, "Tênis de Mesa" },
                    { 5, "Tênis" },
                    { 6, "Badminton" },
                    { 7, "Futevôlei" },
                    { 8, "Beach Tennis" }
                });

            migrationBuilder.CreateIndex(
                name: "IX_SportGroups_SportId",
                table: "SportGroups",
                column: "SportId");

            migrationBuilder.AddForeignKey(
                name: "FK_SportGroups_Sports_SportId",
                table: "SportGroups",
                column: "SportId",
                principalTable: "Sports",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_SportGroups_Sports_SportId",
                table: "SportGroups");

            migrationBuilder.DropTable(
                name: "Sports");

            migrationBuilder.DropIndex(
                name: "IX_SportGroups_SportId",
                table: "SportGroups");

            migrationBuilder.DropColumn(
                name: "SportId",
                table: "SportGroups");

            migrationBuilder.AddColumn<string>(
                name: "SportType",
                table: "MatchGames",
                type: "TEXT",
                nullable: false,
                defaultValue: "");
        }
    }
}
