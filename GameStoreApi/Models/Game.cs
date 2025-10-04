using System.ComponentModel.DataAnnotations;

namespace GameStoreApi.Models
{
    public class Game
    {
        [Key]
        public int Id { get; set; }

        public decimal Price { get; set; }
        public decimal? Discount { get; set; }
        public decimal Rating { get; set; }
        public int RatingCount { get; set; }
        public string ImageUrl { get; set; } = string.Empty;
        public string FileSize { get; set; } = string.Empty;
        public DateTime ReleaseDate { get; set; }

        public virtual ICollection<GameLocalization> Localizations { get; set; } = new List<GameLocalization>();
        public virtual ICollection<GameGenre> GameGenres { get; set; } = new List<GameGenre>();
        public virtual ICollection<GamePlatform> GamePlatforms { get; set; } = new List<GamePlatform>();
    }
}
