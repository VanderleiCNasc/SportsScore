namespace BeachSportsApi.Models;

public class GroupMember
{
    public int GroupId { get; set; }
    public SportGroup Group { get; set; } = null!;

    public string UserId { get; set; } = string.Empty;
    public AppUser User { get; set; } = null!;

    public DateTime JoinedAt { get; set; } = DateTime.UtcNow;
    
    // Admin, Member
    public string Role { get; set; } = "Member"; 
}
