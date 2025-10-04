import { Injectable } from '@angular/core';
import { Game, Comment } from '../models/game.model';

@Injectable({
  providedIn: 'root'
})
export class GameService {
  private games: Game[] = [
    {
      id: 1,
      title: 'Hitman 3',
      publisher: 'IO Interactive',
      price: 59.99,
      rating: 4.5,
      ratingCount: 2847,
      imageUrl: '/assets/images/games/hitman.jpg',
      genres: ['Action', 'Stealth', 'Adventure'],
      platforms: ['PS4', 'PS5', 'XBOX', 'PC'],
      releaseDate: '2021-01-20',
      description: 'The ultimate assassination experience',
      fileSize: '65.2 GB'
    },
    {
      id: 2,
      title: 'Resident Evil Village',
      publisher: 'Capcom',
      price: 59.99,
      rating: 4.6,
      ratingCount: 3921,
      imageUrl: '/assets/images/games/resident-evil-village.png',
      genres: ['Horror', 'Action', 'Survival'],
      platforms: ['PS4', 'PS5', 'XBOX', 'PC'],
      releaseDate: '2021-05-07',
      description: 'Survival horror at its finest',
      fileSize: '27.5 GB'
    },
    {
      id: 3,
      title: 'Resident Evil 2 Deluxe Edition',
      publisher: 'Capcom',
      price: 39.99,
      discount: 20,
      rating: 4.8,
      ratingCount: 15623,
      imageUrl: '/assets/images/games/residentevil.jpg',
      genres: ['Horror', 'Action', 'Survival'],
      platforms: ['PS4', 'PS5', 'XBOX', 'PC'],
      releaseDate: '2019-01-25',
      description: 'The classic survival horror remake',
      fileSize: '21.3 GB'
    },
    {
      id: 4,
      title: 'Eden Tomorrow',
      publisher: 'VectorCell',
      price: 29.99,
      rating: 3.9,
      ratingCount: 847,
      imageUrl: '/assets/images/games/eden-tomorrow.jpg',
      genres: ['Adventure', 'VR', 'Sci-Fi'],
      platforms: ['PS4', 'PSVR'],
      releaseDate: '2019-08-27',
      description: 'A sci-fi VR adventure',
      fileSize: '34.6 GB'
    },
    {
      id: 5,
      title: 'Cyberpunk 2077',
      publisher: 'CD Projekt Red',
      price: 49.99,
      discount: 30,
      rating: 4.2,
      ratingCount: 89234,
      imageUrl: '/assets/images/games/cyberpunk.jpg',
      genres: ['RPG', 'Action', 'Sci-Fi'],
      platforms: ['PS4', 'PS5', 'XBOX', 'PC'],
      releaseDate: '2020-12-10',
      description: 'Open-world cyberpunk RPG',
      fileSize: '70.1 GB'
    },
    {
      id: 6,
      title: 'The Last of Us Part II',
      publisher: 'Naughty Dog',
      price: 69.99,
      rating: 4.9,
      ratingCount: 45621,
      imageUrl: 'assets/images/games/the-last-of-us-part.webp',
      genres: ['Action', 'Adventure', 'Drama'],
      platforms: ['PS4'],
      releaseDate: '2020-06-19',
      description: 'Emotional action-adventure masterpiece',
      fileSize: '78.3 GB'
    }
  ];

  private gameComments: { [gameId: number]: Comment[] } = {
    1: [
      {
        author: 'John Wick',
        date: '15/02/2021',
        text: 'Amazing stealth gameplay and incredible level design. The replay value is through the roof!',
        likes: 42,
        liked: false
      }
    ],
    2: [
      {
        author: 'Leon Kennedy',
        date: '10/05/2021',
        text: 'Lady Dimitrescu is iconic! The game perfectly blends horror and action.',
        likes: 67,
        liked: false
      }
    ],
    3: [
      {
        author: 'Richard Posner',
        date: '19/01/2019',
        text: 'This is a piece of an art, polished to a highest degree.',
        likes: 89,
        liked: false
      }
    ],
    4: [
      {
        author: 'Space Explorer',
        date: '05/09/2019',
        text: 'Great VR experience with immersive environments.',
        likes: 23,
        liked: false
      }
    ]
  };

  getGameById(id: number): Game | undefined {
    return this.games.find(game => game.id === id);
  }

  getCommentsByGameId(gameId: number): Comment[] {
    return this.gameComments[gameId] || [];
  }

  getAllGames(): Game[] {
    return this.games;
  }
}
