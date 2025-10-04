using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace GameStoreApi.Models
{
    public class GameLocalization
    {
        [Key]
        public int Id { get; set; }

        [Required]
        public int GameId { get; set; }

        [Required]
        [StringLength(10)]
        public string LanguageCode { get; set; } = "en";

        [Required]
        public string Title { get; set; } = string.Empty;

        public string Description { get; set; } = string.Empty;
        public string Publisher { get; set; } = string.Empty;

        [ForeignKey("GameId")]
        public virtual Game Game { get; set; } = null!;
    }
}
