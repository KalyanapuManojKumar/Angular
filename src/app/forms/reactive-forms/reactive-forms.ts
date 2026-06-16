import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { debounceTime } from 'rxjs';
import { usernameValidator } from './username.validator';
import { emailExistsValidator } from './email.validator';

@Component({
  selector: 'app-reactive-forms',
  imports: [ReactiveFormsModule],
  templateUrl: './reactive-forms.html',
  styleUrl: './reactive-forms.css',
})
export class ReactiveForms {
  userForm!: FormGroup;

  constructor(private readonly fb: FormBuilder) {
    this.userForm = this.fb.group({
      name: ['', [Validators.required, usernameValidator(), Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email], [emailExistsValidator()]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });

    this.userForm.valueChanges.pipe(debounceTime(300)).subscribe((value) => {
      console.log('Value Changed', value);
    });
  }

  submitForm(): void {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }
    console.log(this.userForm.value);
  }

  get controls() {
    return this.userForm.controls;
  }
}
