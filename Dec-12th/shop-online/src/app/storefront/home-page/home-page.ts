import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product, StorePage } from '../product.model';
import { ProductCard } from '../product-card/product-card';

@Component({
  selector: 'app-home-page',
  imports: [ProductCard],
  templateUrl: './home-page.html'
})
export class HomePage {
  @Input() products: Product[] = [];
  @Output() navigate = new EventEmitter<StorePage>();
  @Output() selectCategory = new EventEmitter<string>();
  @Output() addToCart = new EventEmitter<Product>();
}
