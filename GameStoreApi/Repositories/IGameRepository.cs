using GameStoreApi.DTOs;
using GameStoreApi.Models;

namespace GameStoreApi.Repositories
{
    public interface IGameRepository
    {
        Task<IEnumerable<Game>> GetAllGamesAsync(string culture);
        Task<Game?> GetGameByIdAsync(int id, string culture);
        Task<Game> CreateGameAsync(CreateGameDto gameDto);
        Task<bool> UpdateGameAsync(int id, CreateGameDto gameDto);
        Task<bool> DeleteGameAsync(int id);
        Task<bool> GameExistsAsync(int id);
    }
}
