import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-template-forms',
  imports: [FormsModule],
  templateUrl: './template-forms.html',
  styleUrl: './template-forms.css',
})
export class TemplateForms {
  user = {
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  };

  submitForm(): void {
    console.log('Form Submitted', this.user);
  }
}
