using System.ComponentModel.DataAnnotations;

namespace GameStoreApi.Models
{
    public class Platform
    {
        [Key]
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public virtual ICollection<GamePlatform> GamePlatforms { get; set; } = new List<GamePlatform>();
    }
}
