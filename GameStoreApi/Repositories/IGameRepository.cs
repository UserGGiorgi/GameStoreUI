using GameStoreApi.DTOs;

namespace GameStoreApi.Repositories
{
    public interface IGameRepository
    {
        Task<IEnumerable<GameDto>> GetAllGamesAsync(string culture);
        Task<GameDto?> GetGameByIdAsync(int id, string culture);
        Task<GameDto> CreateGameAsync(CreateGameDto gameDto);
        Task<bool> UpdateGameAsync(int id, CreateGameDto gameDto);
        Task<bool> DeleteGameAsync(int id);
        Task<bool> GameExistsAsync(int id);
    }
}