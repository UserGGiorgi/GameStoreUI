using System.ComponentModel.DataAnnotations;

namespace GameStoreApi.Models
{
    public class Genre
    {
        [Key]
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public virtual ICollection<GameGenre> GameGenres { get; set; } = new List<GameGenre>();
    }
}
