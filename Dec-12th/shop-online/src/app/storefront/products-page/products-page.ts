import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../product.model';
import { ProductCard } from '../product-card/product-card';

@Component({
  selector: 'app-products-page',
  imports: [ProductCard],
  templateUrl: './products-page.html'
})
export class ProductsPage {
  @Input() products: Product[] = [];
  @Input() categories: string[] = [];
  @Input() activeCategory = 'All';
  @Output() categoryChange = new EventEmitter<string>();
  @Output() addToCart = new EventEmitter<Product>();
  @Output() clearFilters = new EventEmitter<void>();
}
