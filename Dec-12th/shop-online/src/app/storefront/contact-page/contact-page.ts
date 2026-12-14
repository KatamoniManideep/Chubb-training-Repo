import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact-page',
  imports: [FormsModule],
  templateUrl: './contact-page.html'
})
export class ContactPage {
  submitted = false;
  contact = { name: '', email: '', subject: '', message: '' };

  submitContact(): void {
    this.submitted = true;
  }

  resetForm(): void {
    this.submitted = false;
    this.contact = { name: '', email: '', subject: '', message: '' };
  }
}
