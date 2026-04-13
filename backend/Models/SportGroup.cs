namespace BeachSportsApi.Models;

public class SportGroup
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string? Description { get; set; }

    public int SportId { get; set; }
    public Sport Sport { get; set; } = null!;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public ICollection<GroupMember> Members { get; set; } = new List<GroupMember>();
    public ICollection<MatchGame> Matches { get; set; } = new List<MatchGame>();
}
