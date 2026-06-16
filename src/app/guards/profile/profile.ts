import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CanComponentDeactivate } from '../can-deactivate.interface';
@Component({
  selector: 'app-profile',
  imports: [FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  name = '';
  isSaved = false;

  save(): void {
    this.isSaved = true;
    alert('Saved Successfully');
  }

  canDeactivate(): boolean {
    if (this.isSaved) {
      return true;
    }
    return confirm('You have unsaved change. Levae Page?');
  }
}
