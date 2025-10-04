using GameStoreApi.DTOs;
using GameStoreApi.Services;
using Microsoft.AspNetCore.Mvc;

namespace GameStoreApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class GamesController : ControllerBase
    {
        private readonly IGameService _gameService;

        public GamesController(IGameService gameService)
        {
            _gameService = gameService;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<GameDto>>> GetGames()
        {
            var culture = HttpContext.Items["Culture"] as string ?? "en";
            var games = await _gameService.GetAllGamesAsync(culture);
            return Ok(games);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<GameDto>> GetGame(int id)
        {
            var culture = HttpContext.Items["Culture"] as string ?? "en";
            var game = await _gameService.GetGameByIdAsync(id, culture);

            if (game == null)
                return NotFound();

            return Ok(game);
        }

        [HttpPost]
        public async Task<ActionResult<GameDto>> CreateGame(CreateGameDto gameDto)
        {
            var game = await _gameService.CreateGameAsync(gameDto);
            return CreatedAtAction(nameof(GetGame), new { id = game.Id }, game);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateGame(int id, CreateGameDto gameDto)
        {
            var result = await _gameService.UpdateGameAsync(id, gameDto);
            if (!result)
                return NotFound();

            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteGame(int id)
        {
            var result = await _gameService.DeleteGameAsync(id);
            if (!result)
                return NotFound();

            return NoContent();
        }
    }
}
