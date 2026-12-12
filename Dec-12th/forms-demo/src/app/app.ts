import { Component, signal } from '@angular/core';
import { EmployeeForm } from './employee-forms/employee-forms';

@Component({
  imports: [EmployeeForm],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  
}
