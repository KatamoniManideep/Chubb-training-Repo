import { Component } from '@angular/core';

interface Product {
  id: number;
  name: string;
  stock: number;
}

@Component({
  selector: 'app-product-stock',
  standalone: true,
  templateUrl: './product-stock.html'
})
export class ProductStock {
  products: Product[] = [
    { id: 101, name: 'Laptop', stock: 10 },
    { id: 102, name: 'Mouse', stock: 0 },
    { id: 103, name: 'Keyboard', stock: 3 },
    { id: 104, name: 'Monitor', stock: 15 }
  ];

  purchaseProduct(product: Product): void {
    if (product.stock > 0) {
      product.stock -= 1;
    }
  }
}