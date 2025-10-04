using GameStoreApi.DTOs;
using GameStoreApi.Models;
using GameStoreApi.Repositories;

namespace GameStoreApi.Services
{
    public class GameService : IGameService
    {
        private readonly IGameRepository _gameRepository;

        public GameService(IGameRepository gameRepository)
        {
            _gameRepository = gameRepository;
        }

        public async Task<IEnumerable<GameDto>> GetAllGamesAsync(string culture)
        {
            var games = await _gameRepository.GetAllGamesAsync(culture);
            return games.Select(game => MapToDto(game, culture));
        }

        public async Task<GameDto?> GetGameByIdAsync(int id, string culture)
        {
            var game = await _gameRepository.GetGameByIdAsync(id, culture);
            return game == null ? null : MapToDto(game, culture);
        }

        public async Task<GameDto> CreateGameAsync(CreateGameDto gameDto)
        {
            var game = await _gameRepository.CreateGameAsync(gameDto);
            return MapToDto(game, "en");
        }

        public async Task<bool> UpdateGameAsync(int id, CreateGameDto gameDto)
        {
            return await _gameRepository.UpdateGameAsync(id, gameDto);
        }

        public async Task<bool> DeleteGameAsync(int id)
        {
            return await _gameRepository.DeleteGameAsync(id);
        }

        private GameDto MapToDto(Game game, string culture)
        {
            var localization = game.Localizations.FirstOrDefault(l => l.LanguageCode == culture)
                            ?? game.Localizations.First(l => l.LanguageCode == "en");

            return new GameDto
            {
                Id = game.Id,
                Title = localization.Title,
                Publisher = localization.Publisher,
                Description = localization.Description,
                Price = game.Price,
                Discount = game.Discount,
                Rating = game.Rating,
                RatingCount = game.RatingCount,
                ImageUrl = game.ImageUrl,
                FileSize = game.FileSize,
                ReleaseDate = game.ReleaseDate,
                Genres = game.GameGenres.Select(gg => gg.Genre.Name).ToList(),
                Platforms = game.GamePlatforms.Select(gp => gp.Platform.Name).ToList()
            };
        }
    }
}
