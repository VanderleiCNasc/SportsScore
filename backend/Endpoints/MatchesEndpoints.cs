using BeachSportsApi.Data;
using BeachSportsApi.Models;
using Microsoft.EntityFrameworkCore;

namespace BeachSportsApi.Endpoints;

public static class MatchesEndpoints
{
    public static void MapMatchesEndpoints(this IEndpointRouteBuilder routes)
    {
        var match = routes.MapGroup("/api/matches").RequireAuthorization();

        match.MapPost("/", async (MatchGame newMatch, AppDbContext db) =>
        {
            // For safety, new matches need approval
            newMatch.IsApproved = false;
            db.MatchGames.Add(newMatch);
            await db.SaveChangesAsync();
            return Results.Created($"/api/matches/{newMatch.Id}", newMatch);
        });

        // Ranking per group
        match.MapGet("/ranking/{groupId}", async (int groupId, AppDbContext db) =>
        {
            var matches = await db.MatchGames
                .Include(m => m.Players)
                .ThenInclude(p => p.User)
                .Where(m => m.GroupId == groupId && m.IsApproved)
                .ToListAsync();

            var playerWins = new Dictionary<string, int>();
            var playerPoints = new Dictionary<string, int>();
            var playerBalance = new Dictionary<string, int>(); // Rastreia o Saldo de Games
            var playerNames = new Dictionary<string, string>();

            foreach(var m in matches)
            {
                foreach(var p in m.Players)
                {
                    playerNames[p.UserId] = p.User.Name ?? p.User.Email ?? "Unknown Player";
                    
                    if (!playerWins.ContainsKey(p.UserId)) 
                    { 
                        playerWins[p.UserId] = 0; 
                        playerPoints[p.UserId] = 0; 
                        playerBalance[p.UserId] = 0;
                    }

                    // Calculo de Saldo
                    int myScore = p.Team == "A" ? m.TeamAScore : m.TeamBScore;
                    int opponentScore = p.Team == "A" ? m.TeamBScore : m.TeamAScore;
                    playerBalance[p.UserId] += (myScore - opponentScore);
                    
                    if (m.WinningTeam == p.Team) {
                        playerWins[p.UserId]++;
                        playerPoints[p.UserId] += 3; // 3 points per win
                    }
                }
            }

            var ranking = playerWins.Select(pw => new {
                UserId = pw.Key,
                Name = playerNames[pw.Key],
                Wins = pw.Value,
                Points = playerPoints[pw.Key],
                GamesBalance = playerBalance[pw.Key]
            })
            .OrderByDescending(r => r.Wins)
            .ThenByDescending(r => r.GamesBalance)
            .ToList();

            return Results.Ok(ranking);
        });
    }
}
