import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EmployeeForms } from './employee-forms';

describe('EmployeeForms', () => {
  let component: EmployeeForms;
  let fixture: ComponentFixture<EmployeeForms>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeForms],
    }).compileComponents();

    fixture = TestBed.createComponent(EmployeeForms);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
