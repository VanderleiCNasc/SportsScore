namespace BeachSportsApi.Models;

public class MatchTeamPlayer
{
    public int MatchId { get; set; }
    public MatchGame Match { get; set; } = null!;

    public string UserId { get; set; } = string.Empty;
    public AppUser User { get; set; } = null!;

    // Identifies if player belongs to "A" or "B"
    public string Team { get; set; } = "A"; 
}
