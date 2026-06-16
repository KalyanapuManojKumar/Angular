import { Component } from '@angular/core';
import { Child } from '../child/child';

@Component({
  selector: 'app-parent',
  imports: [Child],
  templateUrl: './parent.html',
  styleUrl: './parent.css',
})
export class Parent {
  parentData = 'Manoj Kumar';

  childResponse = '';

  handleChildMessage(message: string): void {
    this.childResponse = message;
  }
}
