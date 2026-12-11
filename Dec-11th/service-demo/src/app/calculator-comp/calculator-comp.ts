import { Component,inject } from '@angular/core';
import { Calculator } from '../calculator';

@Component({
  imports: [],
  selector: 'app-calculator-comp',
  styleUrl: './calculator-comp.css',
  templateUrl: './calculator-comp.html',
})
export class CalculatorComp {
  
  calculatorService=inject(Calculator)
  ans:number=15;
  add(){
    this.ans=this.calculatorService.add(10,5);
  }
  sub(){
    this.ans=this.calculatorService.sub(10,5);
  }
  mul(){
    this.ans=this.calculatorService.mul(10,5);
  }
  div(){
    this.ans=this.calculatorService.div(10,5);
  }
}
