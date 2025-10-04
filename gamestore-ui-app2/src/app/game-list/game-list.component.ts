import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FooterContentComponent } from '../shared/footer-content/footer-content.component';
import { Game, SortOption } from '../models/game.model';
import { GameService } from '../services/game.service';

@Component({
  selector: 'app-game-list',
  standalone: true,
  imports: [RouterLink, CommonModule, FormsModule, FooterContentComponent],
  templateUrl: './game-list.component.html',
  styleUrls: ['./game-list.component.css']
})
export class GameListComponent implements OnInit {
  games: Game[] = [];

  sortOptions: SortOption[] = [
    { value: 'title', label: 'Alphabetical' },
    { value: 'price', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'releaseDate', label: 'Newest First' }
  ];

  publishers: string[] = ['All Publishers', 'Capcom', 'IO Interactive', 'CD Projekt Red', 'Naughty Dog', 'VectorCell'];
  genres: string[] = ['Action', 'Adventure', 'Horror', 'RPG', 'Sci-Fi', 'Stealth', 'Survival', 'Drama', 'VR'];
  platforms: string[] = ['PS4', 'PS5', 'XBOX', 'PC', 'PSVR'];

  selectedSort: string = 'title';
  selectedPublisher: string = 'All Publishers';
  selectedGenres: string[] = [];
  selectedPlatforms: string[] = [];
  priceRange = { min: 0, max: 100 };

  constructor(private gameService: GameService) { }

  ngOnInit(): void {
    this.loadGames();
  }

  loadGames(): void {
    console.log('🔄 Loading games from backend API...');
    console.log('🌐 Current language:', this.gameService.getCurrentLanguage());
    console.log('🔗 API URL:', this.gameService['apiUrl']);

    this.gameService.getAllGames().subscribe({
      next: (games) => {
        console.log('✅ Games loaded from backend - Raw response:', games);
        console.log('📊 Number of games received:', games.length);
        console.log('🔍 First game details:', games[0]);

        this.games = games;

        console.log('🎯 Games array after assignment:', this.games);
        console.log('🎯 Filtered games count:', this.filteredGames.length);
      },
      error: (error) => {
        console.error('❌ Error loading games from backend:', error);
        console.error('🔧 Error details:', {
          message: error.message,
          status: error.status,
          statusText: error.statusText,
          url: error.url
        });
      }
    });
  }

  get filteredGames(): Game[] {
    let filtered = this.games;

    if (this.selectedPublisher !== 'All Publishers') {
      filtered = filtered.filter(game => game.publisher === this.selectedPublisher);
    }

    if (this.selectedGenres.length > 0) {
      filtered = filtered.filter(game =>
        this.selectedGenres.some(genre => game.genres.includes(genre))
      );
    }

    if (this.selectedPlatforms.length > 0) {
      filtered = filtered.filter(game =>
        this.selectedPlatforms.some(platform => game.platforms.includes(platform))
      );
    }

    filtered = filtered.filter(game => {
      const finalPrice = this.getFinalPrice(game);
      return finalPrice >= this.priceRange.min && finalPrice <= this.priceRange.max;
    });

    switch (this.selectedSort) {
      case 'title':
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'price':
        filtered.sort((a, b) => this.getFinalPrice(a) - this.getFinalPrice(b));
        break;
      case 'price-desc':
        filtered.sort((a, b) => this.getFinalPrice(b) - this.getFinalPrice(a));
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'releaseDate':
        filtered.sort((a, b) => new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime());
        break;
    }

    return filtered;
  }

  getFinalPrice(game: Game): number {
    return game.discount ? game.price * (1 - game.discount / 100) : game.price;
  }

  toggleGenre(genre: string): void {
    const index = this.selectedGenres.indexOf(genre);
    if (index > -1) {
      this.selectedGenres.splice(index, 1);
    } else {
      this.selectedGenres.push(genre);
    }
  }

  togglePlatform(platform: string): void {
    const index = this.selectedPlatforms.indexOf(platform);
    if (index > -1) {
      this.selectedPlatforms.splice(index, 1);
    } else {
      this.selectedPlatforms.push(platform);
    }
  }

  getStarRating(rating: number): string {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    return '★'.repeat(fullStars) + (halfStar ? '½' : '') + '☆'.repeat(emptyStars);
  }
}
