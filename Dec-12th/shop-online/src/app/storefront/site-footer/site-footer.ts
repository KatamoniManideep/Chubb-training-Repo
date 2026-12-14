import { Component, EventEmitter, Output } from '@angular/core';
import { StorePage } from '../product.model';

@Component({
  selector: 'app-site-footer',
  templateUrl: './site-footer.html'
})
export class SiteFooter {
  @Output() navigate = new EventEmitter<StorePage>();
}
