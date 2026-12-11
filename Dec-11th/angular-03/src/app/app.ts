
import { Component } from '@angular/core';
import { Student } from './student/student';
import { EmployeeList } from './employee-list/employee-list';
import { ProductList } from './product-list/product-list';

@Component({
  imports: [Student,EmployeeList,ProductList],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  // name = "Arjun";

  // maths = 90;
  // science = 75;
  // english = 80;

  // total = this.maths + this.science + this.english;
  // percentage = (this.total / 300) * 100;

  // updateMaths(newMaths: number) {
  //   this.maths = newMaths;
  //   this.calculate();
  // }

  // updateScience(newScience: number) {
  //   this.science = newScience;
  //   this.calculate();
  // }

  // updateEnglish(newEnglish: number) {
  //   this.english = newEnglish;
  //   this.calculate();
  // }

  // calculate() {
  //   this.total = this.maths + this.science + this.english;
  //   this.percentage = (this.total / 300) * 100;
  // }
}
