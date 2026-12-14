import { Component } from '@angular/core';

@Component({
  selector: 'app-day-of-week',
  standalone: true,
  templateUrl: './day-of-week.html'
})
export class DayOfWeek {
  day: number = 1;
  dayNumbers: number[] = [1, 2, 3, 4, 5, 6, 7];

  setDay(value: number): void {
    this.day = value;
  }
}