import { Component, signal, inject } from '@angular/core';
import { Employee } from './employee';
import { CalculatorComp } from './calculator-comp/calculator-comp';

@Component({
  imports: [CalculatorComp],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {

  // employeeService = inject(Employee);
  // employees=this.employeeService.getEmployees();
}