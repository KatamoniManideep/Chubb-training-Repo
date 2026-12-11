import { Component,input,output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-student',
  styleUrl: './student.css',
  templateUrl: './student.html',
})

export class Student {
  Maths = input<number>(0);
  Science = input<number>(0);
  English = input<number>(0);

  newMaths = output<number>();
  newScience = output<number>();
  newEnglish = output<number>();
  

  incMaths() {
    this.newMaths.emit(this.Maths() + 1);
  }
  decMaths(){
    this.newMaths.emit(this.Maths() -1);
  }
  incScience() {
    this.newScience.emit(this.Science() + 1);
  }

  decScience() {
    this.newScience.emit(this.Science() - 1);
  }

  incEnglish() {
    this.newEnglish.emit(this.English() + 1);
  }

  decEnglish() {
    this.newEnglish.emit(this.English() - 1);
  }
}

