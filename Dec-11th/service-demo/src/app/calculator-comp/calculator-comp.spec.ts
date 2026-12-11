import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CalculatorComp } from './calculator-comp';

describe('CalculatorComp', () => {
  let component: CalculatorComp;
  let fixture: ComponentFixture<CalculatorComp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalculatorComp],
    }).compileComponents();

    fixture = TestBed.createComponent(CalculatorComp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
