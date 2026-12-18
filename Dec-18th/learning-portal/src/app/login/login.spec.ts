import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { App } from '../app';
import { routes } from '../app.routes';
import { AuthService } from '../auth-service';

describe('demo login', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes, withComponentInputBinding())],
    });
  });

  it('reports invalid credentials and supports login and logout', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/login');
    await fixture.whenStable();

    const page = fixture.nativeElement as HTMLElement;
    const username = page.querySelector<HTMLInputElement>('#username')!;
    const password = page.querySelector<HTMLInputElement>('#password')!;
    const form = page.querySelector<HTMLFormElement>('form')!;

    username.value = 'emilys';
    username.dispatchEvent(new Event('input'));
    password.value = 'wrong';
    password.dispatchEvent(new Event('input'));
    form.dispatchEvent(new Event('submit'));
    await fixture.whenStable();
    expect(page.querySelector('[role="alert"]')?.textContent).toContain('Invalid username or password');
    expect(page.textContent).toContain('Not logged in');

    password.value = 'emilyspass';
    password.dispatchEvent(new Event('input'));
    form.dispatchEvent(new Event('submit'));
    await fixture.whenStable();
    expect(page.textContent).toContain('Logged in as emilys');
    expect(page.querySelector('form')).toBeNull();
    expect(router.url).toBe('/dashboard/profile');
    expect(page.textContent).toContain('Emily Johnson');

    const logout = Array.from(page.querySelectorAll('button')).find((button) => button.textContent?.includes('Logout'))!;
    logout.click();
    await fixture.whenStable();
    expect(page.textContent).toContain('Not logged in');
    expect(router.url).toBe('/login');
    expect(page.querySelector('form')).not.toBeNull();
  });

  it('redirects unauthenticated dashboard access to login', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/dashboard/profile');
    expect(router.url).toBe('/login');
  });

  it('navigates between the profile and progress pages', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    const auth = TestBed.inject(AuthService);
    auth.login('emilys', 'emilyspass');
    await router.navigateByUrl('/dashboard');
    await fixture.whenStable();

    const page = fixture.nativeElement as HTMLElement;
    expect(router.url).toBe('/dashboard/profile');
    expect(page.textContent).toContain('emily.johnson@x.dummyjson.com');

    const progress = Array.from(page.querySelectorAll('a')).find((link) => link.textContent?.includes('Progress'))!;
    progress.click();
    await fixture.whenStable();
    expect(router.url).toBe('/dashboard/progress');
    expect(page.textContent).toContain('Progress tracking is not available yet.');
  });
});
