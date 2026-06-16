import { Component } from '@angular/core';
import { LifecycleHooks } from '../lifecycle-hooks/lifecycle-hooks';

@Component({
  selector: 'app-parent',
  imports: [LifecycleHooks],
  templateUrl: './parent.html',
  styleUrl: './parent.css',
})
export class Parent {
  username = 'Manoj Kumar';

  showLifecycleComponent = true;

  updateUser(): void {
    this.username = 'Angular Developer ' + Math.floor(Math.random() * 100);
  }

  toggleComponent(): void {
    this.showLifecycleComponent = !this.showLifecycleComponent;
  }
}
