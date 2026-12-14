import { Component } from '@angular/core';
import { ShopOnline } from './shop-online/shop-online';

@Component({
  imports: [ShopOnline],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html'
})
export class App {}
