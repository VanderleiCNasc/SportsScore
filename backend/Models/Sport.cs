namespace BeachSportsApi.Models;

public class Sport
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;

    // Navigation property
    public ICollection<SportGroup> Groups { get; set; } = new List<SportGroup>();
}
