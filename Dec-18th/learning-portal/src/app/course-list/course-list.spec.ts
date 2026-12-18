import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CourseList } from './course-list';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../app.routes';

describe('CourseList', () => {
  let component: CourseList;
  let fixture: ComponentFixture<CourseList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourseList],
      providers: [provideRouter(routes, withComponentInputBinding())],
    }).compileComponents();

    fixture = TestBed.createComponent(CourseList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

describe('course routes', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes, withComponentInputBinding())],
    });
  });

  it('filters on query parameter changes and restores all courses', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/courses?category=development');
    expect(harness.routeNativeElement?.textContent).toContain('Angular Fundamentals');
    expect(harness.routeNativeElement?.textContent).not.toContain('Azure Fundamentals');

    await harness.navigateByUrl('/courses?category=Cloud');
    expect(harness.routeNativeElement?.textContent).toContain('Azure Fundamentals');
    expect(harness.routeNativeElement?.textContent).not.toContain('Angular Fundamentals');

    await harness.navigateByUrl('/courses');
    expect(harness.routeNativeElement?.querySelectorAll('tbody tr')).toHaveLength(6);
  });

  it('shows the selected course and handles an unknown ID', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/courses/101');
    expect(harness.routeNativeElement?.textContent).toContain('Angular Fundamentals');
    expect(harness.routeNativeElement?.textContent).not.toContain('Python Programming');

    await harness.navigateByUrl('/courses/999');
    expect(harness.routeNativeElement?.textContent).toContain('Course not found.');
  });
});
