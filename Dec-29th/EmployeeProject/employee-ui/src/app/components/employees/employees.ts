import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeService } from '../../services/employee';
import { Employee } from '../../models/employee';

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employees.html',
  styleUrl: './employees.css'
})
export class Employees implements OnInit {

  employees: Employee[] = [];

  constructor(private employeeService: EmployeeService) {}

  newEmployee: Employee = {
    id: 0,
    name: '',
    email: '',
    department: '',
    salary: 0
  };

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
  this.employeeService.getEmployees().subscribe({
    next: (data) => {
      this.employees = [...data];
      console.log('Employee count:', this.employees.length);
      console.log(this.employees);
    },
    error: (err) => console.error(err)
  });
}

  addEmployee(): void {
    this.employeeService.addEmployee(this.newEmployee).subscribe({
      next: () => {
        this.loadEmployees();

        this.newEmployee = {
          id: 0,
          name: '',
          email: '',
          department: '',
          salary: 0
        };
      },
      error: (err) => console.error(err)
    });
  }
}