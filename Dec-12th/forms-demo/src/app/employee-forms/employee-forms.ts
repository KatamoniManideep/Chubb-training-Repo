import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee-forms',
  imports: [FormsModule],
  templateUrl: './employee-forms.html',
  styleUrl: './employee-forms.css'
})
export class EmployeeForm {

  employee = {
    name: '',
    email: '',
    department: '',
    salary: null as number | null
  };

  submitted = false;

  registerEmployee() {
    this.submitted = true;
    console.log(this.employee);
  }

}