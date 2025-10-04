import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { FooterContentComponent } from '../shared/footer-content/footer-content.component';
import { GameService } from '../services/game.service';
import { CartService } from '../services/cart.service';
import { Game, Comment } from '../models/game.model';

@Component({
  selector: 'app-game-product',
  standalone: true,
  imports: [CommonModule, FooterContentComponent, RouterLink],
  templateUrl: './game-product.component.html',
  styleUrls: ['./game-product.component.css']
})
export class GameProductComponent implements OnInit, OnDestroy {
  game: Game | undefined;
  comments: Comment[] = [];
  private routeSub: Subscription | undefined;

  currentPage = 1;
  commentsPerPage = 2;

  private taxRate = 10;

  constructor(
    private route: ActivatedRoute,
    private gameService: GameService,
    private cartService: CartService
  ) { }

  ngOnInit(): void {
    this.routeSub = this.route.paramMap.subscribe(params => {
      const gameId = Number(params.get('id'));
      console.log('Route changed - Game ID:', gameId);
      this.loadGameData(gameId);
    });
  }

  ngOnDestroy(): void {
    if (this.routeSub) {
      this.routeSub.unsubscribe();
    }
  }

  loadGameData(gameId: number): void {
    this.game = undefined;
    this.comments = [];
    this.currentPage = 1;

    this.game = this.gameService.getGameById(gameId);
    console.log('Game loaded:', this.game);

    if (this.game) {
      this.comments = this.gameService.getCommentsByGameId(gameId);
      console.log('Comments loaded:', this.comments);
    } else {
      console.warn('Game not found for ID:', gameId);
    }
  }

  getAvailableGameIds(): number[] {
    return this.gameService.getAllGames().map(game => game.id);
  }

  getAdditionalImages(): string[] {
    if (!this.game) return [];
    return [this.game.imageUrl, this.game.imageUrl, this.game.imageUrl];
  }

  calculateTax(): number {
    if (!this.game) return 0;
    return this.getFinalPrice() * (this.taxRate / 100);
  }

  getTaxRate(): number {
    return this.taxRate;
  }

  toggleLike(comment: Comment): void {
    comment.liked = !comment.liked;
    comment.likes += comment.liked ? 1 : -1;
  }

  getFinalPrice(): number {
    if (!this.game) return 0;
    return this.game.discount
      ? this.game.price * (1 - this.game.discount / 100)
      : this.game.price;
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  getStarRating(rating: number): string {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    return '★'.repeat(fullStars) + (halfStar ? '½' : '') + '☆'.repeat(emptyStars);
  }

  addToCart(): void {
    if (this.game) {
      this.cartService.addToCart(this.game);
      alert(`Added ${this.game.title} to cart!`);
    }
  }

  get pagedComments(): Comment[] {
    const start = (this.currentPage - 1) * this.commentsPerPage;
    return this.comments.slice(start, start + this.commentsPerPage);
  }

  totalPages(): number {
    return Math.ceil(this.comments.length / this.commentsPerPage);
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages()) {
      this.currentPage = page;
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages()) this.currentPage++;
  }

  prevPage(): void {
    if (this.currentPage > 1) this.currentPage--;
  }
}
