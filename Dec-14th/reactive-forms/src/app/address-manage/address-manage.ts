
import { Component } from '@angular/core';

import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  FormArray,
  Validators
} from '@angular/forms';

import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-address-manage',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './address-manage.html',
  styleUrl: './address-manage.css',
})
export class AddressManage {

  addressForm = new FormGroup({
    name: new FormControl('', Validators.required),

    mobile: new FormControl<number | null>(
      null, Validators.required
    ),

    addresses: new FormArray([
      new FormControl('', Validators.required)
    ])
  });

  get addresses() {
    return this.addressForm.controls.addresses;
  }

  addAddress() {
    this.addresses.push(
      new FormControl('', Validators.required)
    );
  }

  removeAddress(index: number) {
    this.addresses.removeAt(index);
  }

  submitForm() {
    if (this.addressForm.valid) {
      console.log(this.addressForm.value);
    }
  }
}
