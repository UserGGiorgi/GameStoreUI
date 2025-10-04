using GameStoreApi.Models;
using Microsoft.EntityFrameworkCore;

namespace GameStoreApi.Data
{
    public static class SeedData
    {
        public static async Task Initialize(AppDbContext context)
        {
            await context.Database.EnsureCreatedAsync();

            if (!await context.Games.AnyAsync())
            {
                var games = new List<Game>
                {
                    new Game
                    {
                        Price = 59.99m,
                        Discount = null,
                        Rating = 4.5m,
                        RatingCount = 2847,
                        ImageUrl = "assets/images/games/hitman.jpg",
                        FileSize = "65.2 GB",
                        ReleaseDate = new DateTime(2021, 1, 20),
                        Localizations = new List<GameLocalization>
                        {
                            new GameLocalization
                            {
                                LanguageCode = "en",
                                Title = "Hitman 3",
                                Publisher = "IO Interactive",
                                Description = "The ultimate assassination experience"
                            },
                            new GameLocalization
                            {
                                LanguageCode = "ka",
                                Title = "Hitman 3",
                                Publisher = "IO Interactive",
                                Description = "ულტიმატური მკვლელობის გამოცდილება"
                            },
                            new GameLocalization
                            {
                                LanguageCode = "fr",
                                Title = "Hitman 3",
                                Publisher = "IO Interactive",
                                Description = "L'expérience d'assassinat ultime"
                            }
                        },
                        GameGenres = new List<GameGenre>
                        {
                            new GameGenre { Genre = new Genre { Name = "Action" } },
                            new GameGenre { Genre = new Genre { Name = "Stealth" } },
                            new GameGenre { Genre = new Genre { Name = "Adventure" } }
                        },
                        GamePlatforms = new List<GamePlatform>
                        {
                            new GamePlatform { Platform = new Platform { Name = "PS4" } },
                            new GamePlatform { Platform = new Platform { Name = "PS5" } },
                            new GamePlatform { Platform = new Platform { Name = "XBOX" } },
                            new GamePlatform { Platform = new Platform { Name = "PC" } }
                        }
                    },
                    new Game
                    {
                        Price = 49.99m,
                        Discount = 30,
                        Rating = 4.2m,
                        RatingCount = 89234,
                        ImageUrl = "assets/images/games/cyberpunk.jpg",
                        FileSize = "70.1 GB",
                        ReleaseDate = new DateTime(2020, 12, 10),
                        Localizations = new List<GameLocalization>
                        {
                            new GameLocalization
                            {
                                LanguageCode = "en",
                                Title = "Cyberpunk 2077",
                                Publisher = "CD Projekt Red",
                                Description = "Open-world cyberpunk RPG"
                            },
                            new GameLocalization
                            {
                                LanguageCode = "ka",
                                Title = "Cyberpunk 2077",
                                Publisher = "CD Projekt Red",
                                Description = "ღია სამყაროს კიბერპანკური RPG"
                            },
                            new GameLocalization
                            {
                                LanguageCode = "fr",
                                Title = "Cyberpunk 2077",
                                Publisher = "CD Projekt Red",
                                Description = "RPG cyberpunk en monde ouvert"
                            }
                        },
                        GameGenres = new List<GameGenre>
                        {
                            new GameGenre { Genre = new Genre { Name = "RPG" } },
                            new GameGenre { Genre = new Genre { Name = "Action" } },
                            new GameGenre { Genre = new Genre { Name = "Sci-Fi" } }
                        },
                        GamePlatforms = new List<GamePlatform>
                        {
                            new GamePlatform { Platform = new Platform { Name = "PS4" } },
                            new GamePlatform { Platform = new Platform { Name = "PS5" } },
                            new GamePlatform { Platform = new Platform { Name = "XBOX" } },
                            new GamePlatform { Platform = new Platform { Name = "PC" } }
                        }
                    },
                    new Game
                    {
                        Price = 39.99m,
                        Discount = 20,
                        Rating = 4.8m,
                        RatingCount = 15623,
                        ImageUrl = "assets/images/games/residentevil.jpg",
                        FileSize = "21.3 GB",
                        ReleaseDate = new DateTime(2019, 1, 25),
                        Localizations = new List<GameLocalization>
                        {
                            new GameLocalization
                            {
                                LanguageCode = "en",
                                Title = "Resident Evil 2 Deluxe Edition",
                                Publisher = "Capcom",
                                Description = "The classic survival horror remake"
                            },
                            new GameLocalization
                            {
                                LanguageCode = "ka",
                                Title = "Resident Evil 2 Deluxe Edition",
                                Publisher = "Capcom",
                                Description = "კლასიკური სიურვივალ-ჰორორის რიმეიკი"
                            },
                            new GameLocalization
                            {
                                LanguageCode = "fr",
                                Title = "Resident Evil 2 Deluxe Edition",
                                Publisher = "Capcom",
                                Description = "Le remake classique du survival horror"
                            }
                        },
                        GameGenres = new List<GameGenre>
                        {
                            new GameGenre { Genre = new Genre { Name = "Horror" } },
                            new GameGenre { Genre = new Genre { Name = "Action" } },
                            new GameGenre { Genre = new Genre { Name = "Survival" } }
                        },
                        GamePlatforms = new List<GamePlatform>
                        {
                            new GamePlatform { Platform = new Platform { Name = "PS4" } },
                            new GamePlatform { Platform = new Platform { Name = "PS5" } },
                            new GamePlatform { Platform = new Platform { Name = "XBOX" } },
                            new GamePlatform { Platform = new Platform { Name = "PC" } }
                        }
                    }
                };

                await context.Games.AddRangeAsync(games);
                await context.SaveChangesAsync();
            }
        }
    }
}
