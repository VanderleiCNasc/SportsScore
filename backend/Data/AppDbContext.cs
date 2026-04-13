using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using BeachSportsApi.Models;

namespace BeachSportsApi.Data;

public class AppDbContext : IdentityDbContext<AppUser>
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<SportGroup> SportGroups { get; set; }
    public DbSet<GroupMember> GroupMembers { get; set; }
    public DbSet<MatchGame> MatchGames { get; set; }
    public DbSet<MatchTeamPlayer> MatchTeamPlayers { get; set; }
    public DbSet<Sport> Sports { get; set; }

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);

        // Seed initial sports
        builder.Entity<Sport>().HasData(
            new Sport { Id = 1, Name = "Vôlei" },
            new Sport { Id = 2, Name = "Vôlei de Praia" },
            new Sport { Id = 3, Name = "Padel" },
            new Sport { Id = 4, Name = "Tênis de Mesa" },
            new Sport { Id = 5, Name = "Tênis" },
            new Sport { Id = 6, Name = "Badminton" },
            new Sport { Id = 7, Name = "Futevôlei" },
            new Sport { Id = 8, Name = "Beach Tennis" }
        );

        // GroupMember Keys
        builder.Entity<GroupMember>()
            .HasKey(gm => new { gm.GroupId, gm.UserId });

        builder.Entity<GroupMember>()
            .HasOne(gm => gm.Group)
            .WithMany(g => g.Members)
            .HasForeignKey(gm => gm.GroupId);

        builder.Entity<GroupMember>()
            .HasOne(gm => gm.User)
            .WithMany(u => u.GroupMembers)
            .HasForeignKey(gm => gm.UserId);

        // MatchTeamPlayer Keys
        builder.Entity<MatchTeamPlayer>()
            .HasKey(mtp => new { mtp.MatchId, mtp.UserId });

        builder.Entity<MatchTeamPlayer>()
            .HasOne(mtp => mtp.Match)
            .WithMany(m => m.Players)
            .HasForeignKey(mtp => mtp.MatchId);

        builder.Entity<MatchTeamPlayer>()
            .HasOne(mtp => mtp.User)
            .WithMany(u => u.MatchesPlayed)
            .HasForeignKey(mtp => mtp.UserId);
    }
}
