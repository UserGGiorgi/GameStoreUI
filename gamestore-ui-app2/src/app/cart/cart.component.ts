import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FooterContentComponent } from '../shared/footer-content/footer-content.component';
import { CartService, CartItem } from '../services/cart.service';
import { Game } from '../models/game.model';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FooterContentComponent, RouterLink],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  cartItems: CartItem[] = [];
  subtotal = 0;
  taxAmount = 0;
  total = 0;

  constructor(private cartService: CartService) { }

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart(): void {
    this.cartItems = this.cartService.getCartItems();
    this.subtotal = this.cartService.getSubtotal();
    this.taxAmount = this.cartService.getTaxAmount();
    this.total = this.cartService.getTotal();
  }

  increaseQuantity(item: CartItem): void {
    this.cartService.updateQuantity(item.game.id, item.quantity + 1);
    this.loadCart();
  }

  decreaseQuantity(item: CartItem): void {
    this.cartService.updateQuantity(item.game.id, item.quantity - 1);
    this.loadCart();
  }

  removeItem(gameId: number): void {
    this.cartService.removeFromCart(gameId);
    this.loadCart();
  }

  getFinalPrice(game: Game): number {
    return game.discount
      ? game.price * (1 - game.discount / 100)
      : game.price;
  }

  getTotalItems(): number {
    return this.cartService.getTotalItems();
  }

  checkout(): void {
    if (this.cartItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    alert(`Checkout completed! Total: $${this.total.toFixed(2)}`);
    this.cartService.clearCart();
    this.loadCart();
  }
}
