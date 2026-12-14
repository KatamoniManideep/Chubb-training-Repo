import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StorePage } from '../product.model';

@Component({
  selector: 'app-site-header',
  imports: [FormsModule],
  templateUrl: './site-header.html'
})
export class SiteHeader {
  @Input() activePage: StorePage = 'home';
  @Input() cartCount = 0;
  @Input() searchTerm = '';
  @Output() navigate = new EventEmitter<StorePage>();
  @Output() searchTermChange = new EventEmitter<string>();
  @Output() search = new EventEmitter<void>();
}
