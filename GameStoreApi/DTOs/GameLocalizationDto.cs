namespace GameStoreApi.DTOs
{
    public class GameLocalizationDto
    {
        public string LanguageCode { get; set; } = "en";
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string Publisher { get; set; } = string.Empty;
    }
}
