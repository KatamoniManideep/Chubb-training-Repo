import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DayOfWeek } from './day-of-week';

describe('DayOfWeek', () => {
  let component: DayOfWeek;
  let fixture: ComponentFixture<DayOfWeek>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DayOfWeek],
    }).compileComponents();

    fixture = TestBed.createComponent(DayOfWeek);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
