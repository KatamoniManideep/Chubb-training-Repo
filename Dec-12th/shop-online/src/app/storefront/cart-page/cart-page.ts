import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product, StorePage } from '../product.model';

@Component({
  selector: 'app-cart-page',
  templateUrl: './cart-page.html'
})
export class CartPage {
  @Input() cart: Product[] = [];
  @Input() orderPlaced = false;
  @Input() cartTotal = 0;
  @Output() navigate = new EventEmitter<StorePage>();
  @Output() remove = new EventEmitter<number>();
  @Output() placeOrder = new EventEmitter<void>();

  formatPrice(price: number): string {
    return `$${price.toFixed(2)}`;
  }
}
