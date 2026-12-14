import { Component } from '@angular/core';
import { AboutPage } from '../storefront/about-page/about-page';
import { CartPage } from '../storefront/cart-page/cart-page';
import { ContactPage } from '../storefront/contact-page/contact-page';
import { HomePage } from '../storefront/home-page/home-page';
import { Product, StorePage } from '../storefront/product.model';
import { ProductsPage } from '../storefront/products-page/products-page';
import { SiteFooter } from '../storefront/site-footer/site-footer';
import { SiteHeader } from '../storefront/site-header/site-header';

@Component({
  selector: 'app-shop-online',
  imports: [AboutPage, CartPage, ContactPage, HomePage, ProductsPage, SiteFooter, SiteHeader],
  templateUrl: './shop-online.html'
})
export class ShopOnline {
  readonly products: Product[] = [
    { id: 1, name: 'Cloud Knit Everyday Hoodie', category: 'Fashion', price: 54.99, rating: 4.8, badge: 'BESTSELLER', icon: '🧥', artwork: 'linear-gradient(145deg, #f8e9dc, #e8cbbb)' },
    { id: 2, name: 'Studio Wireless Headphones', category: 'Electronics', price: 89.99, rating: 4.7, badge: '−20%', icon: '🎧', artwork: 'linear-gradient(145deg, #e4e6f4, #c8c8e2)' },
    { id: 3, name: 'The Weekend Ceramic Set', category: 'Home', price: 38, rating: 4.9, icon: '☕', artwork: 'linear-gradient(145deg, #e4eee3, #bed0bb)' },
    { id: 4, name: 'Daylight Everyday Sneakers', category: 'Fashion', price: 72, rating: 4.6, icon: '👟', artwork: 'linear-gradient(145deg, #f5e3d6, #e9c2a8)' },
    { id: 5, name: 'Mini Bloom Desk Lamp', category: 'Home', price: 46.5, rating: 4.8, badge: 'NEW', icon: '💡', artwork: 'linear-gradient(145deg, #f7edce, #e9d69b)' },
    { id: 6, name: 'Pocket Sound Bluetooth Speaker', category: 'Electronics', price: 32.99, rating: 4.5, icon: '🔊', artwork: 'linear-gradient(145deg, #dcece8, #b5d4cb)' },
    { id: 7, name: 'Everywhere Canvas Tote', category: 'Accessories', price: 24, rating: 4.7, icon: '👜', artwork: 'linear-gradient(145deg, #f3e1e3, #e5c1c9)' },
    { id: 8, name: 'Sunday Soft Throw Blanket', category: 'Home', price: 58, rating: 4.9, icon: '🧶', artwork: 'linear-gradient(145deg, #f1e7d8, #ddc9ae)' }
  ];

  readonly categories = ['All', 'Fashion', 'Electronics', 'Home', 'Accessories'];
  activePage: StorePage = 'home';
  activeCategory = 'All';
  searchTerm = '';
  cart: Product[] = [];
  orderPlaced = false;

  get filteredProducts(): Product[] {
    const query = this.searchTerm.trim().toLowerCase();
    return this.products.filter(product => {
      const matchesCategory = this.activeCategory === 'All' || product.category === this.activeCategory;
      const matchesSearch = !query || `${product.name} ${product.category}`.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }

  get cartTotal(): number {
    return this.cart.reduce((total, product) => total + product.price, 0);
  }

  navigate(page: StorePage): void {
    this.activePage = page;
    this.orderPlaced = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  searchProducts(): void {
    this.activeCategory = 'All';
    this.activePage = 'products';
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.activeCategory = 'All';
  }

  addToCart(product: Product): void {
    this.cart = [...this.cart, product];
  }

  removeFromCart(index: number): void {
    this.cart = this.cart.filter((_, itemIndex) => itemIndex !== index);
  }

  placeOrder(): void {
    this.cart = [];
    this.orderPlaced = true;
  }
}
