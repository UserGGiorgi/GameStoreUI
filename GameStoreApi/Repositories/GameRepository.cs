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

        public async Task<IEnumerable<Game>> GetAllGamesAsync(string culture)
        {
            return await _context.Games
                .Include(g => g.Localizations)
                .Include(g => g.GameGenres)
                    .ThenInclude(gg => gg.Genre)
                .Include(g => g.GamePlatforms)
                    .ThenInclude(gp => gp.Platform)
                .ToListAsync();
        }

        public async Task<Game?> GetGameByIdAsync(int id, string culture)
        {
            return await _context.Games
                .Include(g => g.Localizations)
                .Include(g => g.GameGenres)
                    .ThenInclude(gg => gg.Genre)
                .Include(g => g.GamePlatforms)
                    .ThenInclude(gp => gp.Platform)
                .FirstOrDefaultAsync(g => g.Id == id);
        }

        public async Task<Game> CreateGameAsync(CreateGameDto gameDto)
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

                // Add localizations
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

                // Add genres
                foreach (var genreName in gameDto.Genres)
                {
                    var genre = await _context.Genres.FirstOrDefaultAsync(g => g.Name == genreName)
                                ?? new Genre { Name = genreName };
                    game.GameGenres.Add(new GameGenre { Genre = genre });
                }

                // Add platforms
                foreach (var platformName in gameDto.Platforms)
                {
                    var platform = await _context.Platforms.FirstOrDefaultAsync(p => p.Name == platformName)
                                  ?? new Platform { Name = platformName };
                    game.GamePlatforms.Add(new GamePlatform { Platform = platform });
                }

                _context.Games.Add(game);
                await _context.SaveChangesAsync();
                await transaction.CommitAsync();

                return game;
            }
            catch
            {
                await transaction.RollbackAsync();
                throw;
            }
        }

        public Task<bool> UpdateGameAsync(int id, CreateGameDto gameDto)
        {
            return Task.FromResult(true);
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
    }
}
