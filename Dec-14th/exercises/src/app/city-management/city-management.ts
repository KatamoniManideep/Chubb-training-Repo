import { Component } from '@angular/core';

@Component({
  selector: 'app-city-management',
  standalone: true,
  templateUrl: './city-management.html'
})
export class CityManagement {
  cities: string[] = ['Hyderabad', 'Mumbai', 'Delhi', 'Pune', 'Chennai'];
  showCities: boolean = true;

  toggleVisibility(): void {
    this.showCities = !this.showCities;
  }

  deleteCity(index: number): void {
    this.cities.splice(index, 1);
  }

  clearAll(): void {
    this.cities = [];
  }
}