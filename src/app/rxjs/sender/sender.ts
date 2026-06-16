import { Component } from '@angular/core';
import { SubjectService } from '../subject';

@Component({
  selector: 'app-sender',
  imports: [],
  templateUrl: './sender.html',
  styleUrl: './sender.css',
})
export class Sender {
  constructor(private readonly subjectService: SubjectService) {}

  send(): void {
    this.subjectService.sendMessage('Hello Angular');
  }

  sendUser(): void {
    this.subjectService.behaviourSubjectMessage('Hello Angular');
  }
}
