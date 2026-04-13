using BeachSportsApi.Data;
using Microsoft.EntityFrameworkCore;

namespace BeachSportsApi.Endpoints;

public static class SportsEndpoints
{
    public static void MapSportsEndpoints(this IEndpointRouteBuilder routes)
    {
        var group = routes.MapGroup("/api/sports").RequireAuthorization();

        group.MapGet("/", async (AppDbContext db) =>
        {
            return await db.Sports.Select(s => new { s.Id, s.Name }).ToListAsync();
        });
    }
}
