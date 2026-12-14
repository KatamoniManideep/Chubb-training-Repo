import { Component } from '@angular/core';

import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';

@Component({
  selector: 'app-account-registration',
  imports: [ReactiveFormsModule],
  templateUrl: './account-registration.html',
  styleUrl: './account-registration.css'
})
export class AccountRegistration {

  registrationForm = new FormGroup({

    username: new FormControl('', [
      Validators.required,
      this.noSpaces
    ]),

    password: new FormControl('', [
      Validators.required,
      Validators.minLength(6)
    ]),

    confirmPassword: new FormControl('', [
      Validators.required
    ]),

    mobileNumber:new FormControl(0,[
      Validators.minLength(10),
      Validators.maxLength(10),
      this.startWithZero
    ])

  }, {
    validators: this.passwordMatch
  });


  noSpaces(control: AbstractControl): ValidationErrors | null {

    if (control.value?.includes(' ')) { // null.includes(' ') will throw an error if control.value is null or undefined, so we use optional chaining (?.) to safely check for spaces
      return { spacesNotAllowed: true };
    }

    return null;
  }

  startWithZero(control: AbstractControl):ValidationErrors | null{
    const val:boolean=control.value.toString().startsWith("0");
    if(val){
      return {startsWithZero: true};
    }

    return null;
  }


  passwordMatch(control: AbstractControl): ValidationErrors | null {

    let password = control.get('password')?.value;

    let confirmPassword = control.get('confirmPassword')?.value;

    if (password !== confirmPassword) {
      return { passwordMismatch: true };
    }

    return null;
  }


  register() {
    if (this.registrationForm.valid) {
      console.log('Registration Successful');
    }
  }

}