using BeachSportsApi.Data;
using BeachSportsApi.Models;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace BeachSportsApi.Endpoints;

public static class GroupsEndpoints
{
    public static void MapGroupsEndpoints(this IEndpointRouteBuilder routes)
    {
        var group = routes.MapGroup("/api/groups").RequireAuthorization();

        group.MapGet("/", async (AppDbContext db) =>
        {
            return await db.SportGroups.Select(g => new { g.Id, g.Name, g.Description, g.CreatedAt }).ToListAsync();
        });

        group.MapPost("/", async (SportGroup newGroup, ClaimsPrincipal user, AppDbContext db) =>
        {
            var userId = user.FindFirstValue(ClaimTypes.NameIdentifier);
            if (userId == null) return Results.Unauthorized();

            db.SportGroups.Add(newGroup);
            await db.SaveChangesAsync();

            db.GroupMembers.Add(new GroupMember
            {
                GroupId = newGroup.Id,
                UserId = userId,
                Role = "Admin" // Creator starts as Group Admin
            });
            await db.SaveChangesAsync();

            return Results.Created($"/api/groups/{newGroup.Id}", newGroup);
        });

        group.MapGet("/{id}", async (int id, AppDbContext db) =>
        {
            var group = await db.SportGroups
                .Include(g => g.Members)
                .ThenInclude(m => m.User)
                .FirstOrDefaultAsync(g => g.Id == id);
            
            if (group == null) return Results.NotFound();

            return Results.Ok(new {
                group.Id, group.Name, group.Description,
                Members = group.Members.Select(m => new { m.UserId, Email = m.User.Email, Name = m.User.Name, m.Role })
            });
        });
    }
}
