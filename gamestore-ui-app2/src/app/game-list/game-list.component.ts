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
  currentLanguage: string = 'en';
  isLoading: boolean = false;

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
    const storedLanguage = localStorage.getItem('preferredLanguage');
    this.currentLanguage = storedLanguage || 'en';
    this.gameService.setLanguage(this.currentLanguage);

    console.log('🚀 Initializing GameListComponent');
    console.log('🌐 Initial language:', this.currentLanguage);

    this.loadGames();
  }

  changeLanguage(language: string): void {
    if (this.currentLanguage === language) return;

    console.log(`🔄 Changing language to: ${language}`);
    this.currentLanguage = language;
    this.gameService.setLanguage(language);
    this.isLoading = true;

    this.loadGames();
  }

  getLanguageName(langCode: string): string {
    const languageNames: { [key: string]: string } = {
      'en': 'English',
      'ka': 'ქართული',
      'fr': 'Français'
    };
    return languageNames[langCode] || langCode;
  }

  loadGames(): void {
    console.log('🔄 Loading games from backend API...');
    console.log('🌐 Current language:', this.currentLanguage);
    console.log('🔗 API URL:', this.gameService['apiUrl']);

    this.isLoading = true;

    this.gameService.getAllGames().subscribe({
      next: (games) => {
        console.log(`✅ Successfully loaded ${games.length} games in ${this.currentLanguage}`);
        console.log('🔍 First game details:', games[0]);

        this.games = games;
        this.isLoading = false;

        console.log('🎯 Games array after assignment:', this.games);
        console.log('🎯 Filtered games count:', this.filteredGames.length);
      },
      error: (error) => {
        console.error(`❌ Error loading games in ${this.currentLanguage}:`, error);
        console.error('🔧 Error details:', {
          message: error.message,
          status: error.status,
          statusText: error.statusText,
          url: error.url
        });

        this.isLoading = false;
        alert(`Cannot load games in ${this.getLanguageName(this.currentLanguage)}. Please make sure the backend API is running.`);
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

  isLanguageActive(language: string): boolean {
    return this.currentLanguage === language;
  }
  clearFilters(): void {
    this.selectedPublisher = 'All Publishers';
    this.selectedGenres = [];
    this.selectedPlatforms = [];
    this.priceRange = { min: 0, max: 100 };
    this.selectedSort = 'title';
  }
}
