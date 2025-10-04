namespace GameStoreApi.DTOs
{
    public class CreateGameDto
    {
        public decimal Price { get; set; }
        public decimal? Discount { get; set; }
        public decimal Rating { get; set; }
        public int RatingCount { get; set; }
        public string ImageUrl { get; set; } = string.Empty;
        public string FileSize { get; set; } = string.Empty;
        public DateTime ReleaseDate { get; set; }
        public List<GameLocalizationDto> Localizations { get; set; } = new();
        public List<string> Genres { get; set; } = new();
        public List<string> Platforms { get; set; } = new();
    }
}
