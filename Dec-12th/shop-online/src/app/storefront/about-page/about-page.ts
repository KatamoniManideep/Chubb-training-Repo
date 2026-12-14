import { Component, EventEmitter, Output } from '@angular/core';
import { StorePage } from '../product.model';

@Component({
  selector: 'app-about-page',
  templateUrl: './about-page.html'
})
export class AboutPage {
  @Output() navigate = new EventEmitter<StorePage>();
}
