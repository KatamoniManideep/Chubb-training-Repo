import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-student-grades',
  styleUrl: './student-grades.css',
  templateUrl: './student-grades.html',
})
export class StudentGrades {
  students: { name: string; marks: number }[] = [
    { name: 'Rahul', marks: 85 },
    { name: 'Priya', marks: 72 },
    { name: 'David', marks: 45 },
    { name: 'Sneha', marks: 30 },
    { name: 'Arjun', marks: 95 }
  ]
}
