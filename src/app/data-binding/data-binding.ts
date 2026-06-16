import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css',
})
export class DataBinding {
  appName = 'Angular Data Binding';

  // Property Binding
  imageUrl =
    'https://angular.io/assets/images/logos/angular/angular.svg';

  isButtonDisabled = false;

  // Event Binding
  clickCount = 0;

  incrementCounter(): void {
    this.clickCount++;
  }

  // Two-Way Binding
  userName = 'Manoj Kumar';
}
