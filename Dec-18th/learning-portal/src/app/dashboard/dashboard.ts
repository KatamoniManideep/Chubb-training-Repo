import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { AuthService } from '../auth-service';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, RouterOutlet],
  template: `
    <h2>My Dashboard</h2>
    <nav>
      <a routerLink="profile">Profile</a> |
      <a routerLink="progress">Progress</a>
    </nav>
    <hr />
    <router-outlet />
  `,
})
export class Dashboard {}

@Component({
  selector: 'app-profile',
  template: `
    <h3>Profile</h3>
    <p>Name: Emily Johnson</p>
    <p>Username: {{ auth.user() }}</p>
    <p>Email: emily.johnson&#64;x.dummyjson.com</p>
  `,
})
export class Profile {
  readonly auth = inject(AuthService);
}

@Component({
  selector: 'app-progress',
  template: `
    <h3>Progress</h3>
    <p>Progress tracking is not available yet.</p>
  `,
})
export class Progress {}
