using Microsoft.AspNetCore.Identity;

namespace BeachSportsApi.Models;

public class AppUser : IdentityUser
{
    public string? Name { get; set; }
    public string? PhotoUrl { get; set; }
    
    // Navigation properties
    public ICollection<GroupMember> GroupMembers { get; set; } = new List<GroupMember>();
    public ICollection<MatchTeamPlayer> MatchesPlayed { get; set; } = new List<MatchTeamPlayer>();
}
