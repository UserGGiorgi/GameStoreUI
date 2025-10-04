import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Game } from '../models/game.model';

export interface CartItem {
  game: Game;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems: CartItem[] = [];
  private taxRate = 0.1;

  private cartItemsSubject = new BehaviorSubject<CartItem[]>([]);
  public cartItems$ = this.cartItemsSubject.asObservable();

  constructor() { }

  private updateCart(): void {
    this.cartItemsSubject.next([...this.cartItems]);
  }

  addToCart(game: Game): void {
    const existingItem = this.cartItems.find(item => item.game.id === game.id);

    if (existingItem) {
      existingItem.quantity++;
    } else {
      this.cartItems.push({ game, quantity: 1 });
    }
    this.updateCart();
  }

  removeFromCart(gameId: number): void {
    this.cartItems = this.cartItems.filter(item => item.game.id !== gameId);
    this.updateCart();
  }

  updateQuantity(gameId: number, quantity: number): void {
    const item = this.cartItems.find(item => item.game.id === gameId);
    if (item) {
      if (quantity <= 0) {
        this.removeFromCart(gameId);
      } else {
        item.quantity = quantity;
        this.updateCart();
      }
    }
  }

  getCartItems(): CartItem[] {
    return [...this.cartItems];
  }

  getSubtotal(): number {
    return this.cartItems.reduce((total, item) => {
      const price = item.game.discount
        ? item.game.price * (1 - item.game.discount / 100)
        : item.game.price;
      return total + (price * item.quantity);
    }, 0);
  }

  getTaxAmount(): number {
    return this.getSubtotal() * this.taxRate;
  }

  getTotal(): number {
    return this.getSubtotal() + this.getTaxAmount();
  }

  getTotalItems(): number {
    return this.cartItems.reduce((total, item) => total + item.quantity, 0);
  }

  clearCart(): void {
    this.cartItems = [];
    this.updateCart();
  }
}
