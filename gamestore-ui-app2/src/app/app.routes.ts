import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { GameListComponent } from './game-list/game-list.component';
import { GameProductComponent } from './game-product/game-product.component';
import { CartComponent } from './cart/cart.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'games', component: GameListComponent },
  { path: 'product/:id', component: GameProductComponent },
  { path: 'cart', component: CartComponent },
  { path: '**', redirectTo: '' }
];
