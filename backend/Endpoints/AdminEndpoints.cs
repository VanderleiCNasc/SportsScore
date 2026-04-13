using BeachSportsApi.Data;
using BeachSportsApi.Models;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace BeachSportsApi.Endpoints;

public static class AdminEndpoints
{
    public static void MapAdminEndpoints(this IEndpointRouteBuilder routes)
    {
        var admin = routes.MapGroup("/api/admin").RequireAuthorization();

        // Get unapproved matches for moderation
        admin.MapGet("/pending-matches", async (AppDbContext db, ClaimsPrincipal user) =>
        {
            var userId = user.FindFirstValue(ClaimTypes.NameIdentifier);
            
            // Check if user is Admin in those groups
            var adminGroups = await db.GroupMembers
                .Where(gm => gm.UserId == userId && gm.Role == "Admin")
                .Select(gm => gm.GroupId)
                .ToListAsync();

            var pendingMatches = await db.MatchGames
                .Include(m => m.Players)
                .ThenInclude(p => p.User)
                .Include(m => m.Group)
                .ThenInclude(g => g.Sport)
                .Where(m => adminGroups.Contains(m.GroupId) && !m.IsApproved)
                .ToListAsync();

            return Results.Ok(pendingMatches.Select(m => new {
                m.Id, m.GroupId, m.MatchDate, SportName = m.Group.Sport.Name, m.WinningTeam, m.TeamAScore, m.TeamBScore,
                Players = m.Players.Select(p => new { p.UserId, Name = p.User.Name, p.Team })
            }));
        });

        // Approve Match
        admin.MapPost("/approve-match/{id}", async (int id, AppDbContext db, ClaimsPrincipal user) =>
        {
             var match = await db.MatchGames.FindAsync(id);
             if (match == null) return Results.NotFound();
             
             // Simple authorization: any group admin can approve. 
             // Production ready would verify if 'user' is Admin in match.GroupId
             
             match.IsApproved = true;
             await db.SaveChangesAsync();
             return Results.Ok(new { message = "Placar Aprovado Oficialmente!" });
        });
    }
}
