namespace BeachSportsApi.Models;

public class MatchGame
{
    public int Id { get; set; }
    public int GroupId { get; set; }
    public SportGroup Group { get; set; } = null!;

    public DateTime MatchDate { get; set; } = DateTime.UtcNow;

    // Defines which team won: "A" or "B"
    public string? WinningTeam { get; set; } 

    // Match score
    public int TeamAScore { get; set; }
    public int TeamBScore { get; set; }

    // Admin/Moderator approval flag
    public bool IsApproved { get; set; } = false;

    public ICollection<MatchTeamPlayer> Players { get; set; } = new List<MatchTeamPlayer>();
}
