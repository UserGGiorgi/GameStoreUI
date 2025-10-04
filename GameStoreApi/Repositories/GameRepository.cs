using GameStoreApi.Data;
using GameStoreApi.DTOs;
using GameStoreApi.Models;
using Microsoft.EntityFrameworkCore;

namespace GameStoreApi.Repositories
{
    public class GameRepository : IGameRepository
    {
        private readonly AppDbContext _context;

        public GameRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<GameDto>> GetAllGamesAsync(string culture)
        {
            var games = await _context.Games
                .Include(g => g.Localizations)
                .Include(g => g.GameGenres)
                    .ThenInclude(gg => gg.Genre)
                .Include(g => g.GamePlatforms)
                    .ThenInclude(gp => gp.Platform)
                .ToListAsync();

            return games.Select(game => MapToGameDto(game, culture)).ToList();
        }

        public async Task<GameDto?> GetGameByIdAsync(int id, string culture)
        {
            var game = await _context.Games
                .Include(g => g.Localizations)
                .Include(g => g.GameGenres)
                    .ThenInclude(gg => gg.Genre)
                .Include(g => g.GamePlatforms)
                    .ThenInclude(gp => gp.Platform)
                .FirstOrDefaultAsync(g => g.Id == id);

            return game == null ? null : MapToGameDto(game, culture);
        }

        public async Task<GameDto> CreateGameAsync(CreateGameDto gameDto)
        {
            using var transaction = await _context.Database.BeginTransactionAsync();

            try
            {
                var game = new Game
                {
                    Price = gameDto.Price,
                    Discount = gameDto.Discount,
                    Rating = gameDto.Rating,
                    RatingCount = gameDto.RatingCount,
                    ImageUrl = gameDto.ImageUrl,
                    FileSize = gameDto.FileSize,
                    ReleaseDate = gameDto.ReleaseDate
                };

                foreach (var locDto in gameDto.Localizations)
                {
                    game.Localizations.Add(new GameLocalization
                    {
                        LanguageCode = locDto.LanguageCode,
                        Title = locDto.Title,
                        Description = locDto.Description,
                        Publisher = locDto.Publisher
                    });
                }

                foreach (var genreName in gameDto.Genres)
                {
                    var genre = await _context.Genres.FirstOrDefaultAsync(g => g.Name == genreName)
                                ?? new Genre { Name = genreName };
                    game.GameGenres.Add(new GameGenre { Genre = genre });
                }

                foreach (var platformName in gameDto.Platforms)
                {
                    var platform = await _context.Platforms.FirstOrDefaultAsync(p => p.Name == platformName)
                                  ?? new Platform { Name = platformName };
                    game.GamePlatforms.Add(new GamePlatform { Platform = platform });
                }

                _context.Games.Add(game);
                await _context.SaveChangesAsync();
                await transaction.CommitAsync();

                return MapToGameDto(game, "en");
            }
            catch
            {
                await transaction.RollbackAsync();
                throw;
            }
        }

        public async Task<bool> UpdateGameAsync(int id, CreateGameDto gameDto)
        {
            using var transaction = await _context.Database.BeginTransactionAsync();

            try
            {
                var game = await _context.Games
                    .Include(g => g.Localizations)
                    .Include(g => g.GameGenres)
                    .Include(g => g.GamePlatforms)
                    .FirstOrDefaultAsync(g => g.Id == id);

                if (game == null) return false;

                game.Price = gameDto.Price;
                game.Discount = gameDto.Discount;
                game.Rating = gameDto.Rating;
                game.RatingCount = gameDto.RatingCount;
                game.ImageUrl = gameDto.ImageUrl;
                game.FileSize = gameDto.FileSize;
                game.ReleaseDate = gameDto.ReleaseDate;

                _context.GameLocalizations.RemoveRange(game.Localizations);
                foreach (var locDto in gameDto.Localizations)
                {
                    game.Localizations.Add(new GameLocalization
                    {
                        LanguageCode = locDto.LanguageCode,
                        Title = locDto.Title,
                        Description = locDto.Description,
                        Publisher = locDto.Publisher
                    });
                }

                _context.GameGenres.RemoveRange(game.GameGenres);
                foreach (var genreName in gameDto.Genres)
                {
                    var genre = await _context.Genres.FirstOrDefaultAsync(g => g.Name == genreName)
                                ?? new Genre { Name = genreName };
                    game.GameGenres.Add(new GameGenre { Genre = genre });
                }

                _context.GamePlatforms.RemoveRange(game.GamePlatforms);
                foreach (var platformName in gameDto.Platforms)
                {
                    var platform = await _context.Platforms.FirstOrDefaultAsync(p => p.Name == platformName)
                                  ?? new Platform { Name = platformName };
                    game.GamePlatforms.Add(new GamePlatform { Platform = platform });
                }

                await _context.SaveChangesAsync();
                await transaction.CommitAsync();
                return true;
            }
            catch
            {
                await transaction.RollbackAsync();
                throw;
            }
        }

        public async Task<bool> DeleteGameAsync(int id)
        {
            using var transaction = await _context.Database.BeginTransactionAsync();

            try
            {
                var game = await _context.Games
                    .Include(g => g.Localizations)
                    .Include(g => g.GameGenres)
                    .Include(g => g.GamePlatforms)
                    .FirstOrDefaultAsync(g => g.Id == id);

                if (game == null) return false;

                _context.GameLocalizations.RemoveRange(game.Localizations);
                _context.GameGenres.RemoveRange(game.GameGenres);
                _context.GamePlatforms.RemoveRange(game.GamePlatforms);
                _context.Games.Remove(game);

                await _context.SaveChangesAsync();
                await transaction.CommitAsync();
                return true;
            }
            catch
            {
                await transaction.RollbackAsync();
                throw;
            }
        }

        public async Task<bool> GameExistsAsync(int id)
        {
            return await _context.Games.AnyAsync(g => g.Id == id);
        }

        private GameDto MapToGameDto(Game game, string culture)
        {
            var localization = game.Localizations.FirstOrDefault(l => l.LanguageCode == culture)
                              ?? game.Localizations.FirstOrDefault(l => l.LanguageCode == "en")
                              ?? new GameLocalization
                              {
                                  Title = "No Title",
                                  Description = "No Description",
                                  Publisher = "Unknown Publisher"
                              };

            return new GameDto
            {
                Id = game.Id,
                Title = localization.Title,
                Description = localization.Description,
                Publisher = localization.Publisher,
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