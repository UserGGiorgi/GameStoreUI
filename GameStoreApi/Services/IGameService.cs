using GameStoreApi.DTOs;

namespace GameStoreApi.Services
{
    public interface IGameService
    {
        Task<IEnumerable<GameDto>> GetAllGamesAsync(string culture);
        Task<GameDto?> GetGameByIdAsync(int id, string culture);
        Task<GameDto> CreateGameAsync(CreateGameDto gameDto);
        Task<bool> UpdateGameAsync(int id, CreateGameDto gameDto);
        Task<bool> DeleteGameAsync(int id);
    }
}
