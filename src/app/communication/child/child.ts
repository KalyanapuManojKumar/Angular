import { Component } from '@angular/core';
import { Input,Output,EventEmitter } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.html',
  styleUrl: './child.css',
})
export class Child {
  @Input() userName = '';

  @Output() messageSent = new EventEmitter<string>();

  sendMessage(): void {
    this.messageSent.emit(
      `Hello Parent! Message received from ${this.userName}`
    );
  }
}
