using GameStoreApi.DTOs;
using GameStoreApi.Models;
using GameStoreApi.Repositories;

namespace GameStoreApi.Services
{
    public class GameService : IGameService
    {
        private readonly IGameRepository _repository;

        public GameService(IGameRepository repository)
        {
            _repository = repository;
        }

        public async Task<IEnumerable<GameDto>> GetAllGamesAsync(string culture)
        {
            return await _repository.GetAllGamesAsync(culture);
        }

        public async Task<GameDto?> GetGameByIdAsync(int id, string culture)
        {
            return await _repository.GetGameByIdAsync(id, culture);
        }

        public async Task<GameDto> CreateGameAsync(CreateGameDto gameDto)
        {
            return await _repository.CreateGameAsync(gameDto);
        }

        public async Task<bool> UpdateGameAsync(int id, CreateGameDto gameDto)
        {
            return await _repository.UpdateGameAsync(id, gameDto);
        }

        public async Task<bool> DeleteGameAsync(int id)
        {
            return await _repository.DeleteGameAsync(id);
        }
    }
}
