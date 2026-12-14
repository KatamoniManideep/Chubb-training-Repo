
import { Component } from '@angular/core';
import { JsonPipe } from '@angular/common';

import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  FormArray,
  Validators
} from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule, JsonPipe],
  selector: 'app-work-experience',
  styleUrl: './work-experience.css',
  templateUrl: './work-experience.html',
})
export class WorkExperience {

  workForm = new FormGroup({
    employeeName: new FormControl('', Validators.required),

    employeeMail: new FormControl('', [
      Validators.required,
      Validators.email
    ]),

    experiences: new FormArray([
      this.createExperience()
    ])
  });

  createExperience(): FormGroup {
    return new FormGroup({
      name: new FormControl('', Validators.required),
      designation: new FormControl('', Validators.required),
      yoe: new FormControl(0, Validators.required),
      salary: new FormControl(0, [
        Validators.required,
        Validators.min(10000)
      ])
    });
  }

  get experiences() {
    return this.workForm.controls.experiences;
  }

  addExperience() {
    this.experiences.push(this.createExperience());
  }

  removeExperience(index: number) {
    this.experiences.removeAt(index);
  }

  submitForm() {
    if (this.workForm.valid) {
      console.log(this.workForm.value);
    }
  }
}
