import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CourseShell } from './course-shell';

describe('CourseShell', () => {
  let component: CourseShell;
  let fixture: ComponentFixture<CourseShell>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourseShell],
    }).compileComponents();

    fixture = TestBed.createComponent(CourseShell);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
