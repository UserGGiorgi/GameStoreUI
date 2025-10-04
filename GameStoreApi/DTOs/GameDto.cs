namespace GameStoreApi.DTOs
{
    public class GameDto
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Publisher { get; set; } = string.Empty;
        public decimal Price { get; set; }
        public decimal? Discount { get; set; }
        public decimal Rating { get; set; }
        public int RatingCount { get; set; }
        public string ImageUrl { get; set; } = string.Empty;
        public List<string> Genres { get; set; } = new();
        public List<string> Platforms { get; set; } = new();
        public DateTime ReleaseDate { get; set; }
        public string Description { get; set; } = string.Empty;
        public string FileSize { get; set; } = string.Empty;
    }
}
