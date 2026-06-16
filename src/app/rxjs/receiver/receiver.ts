import { Component, inject } from '@angular/core';
import { SubjectService } from '../subject';

@Component({
  selector: 'app-receiver',
  imports: [],
  templateUrl: './receiver.html',
  styleUrl: './receiver.css',
})
export class Receiver {
  private readonly subjectService = inject(SubjectService);
  user$ = this.subjectService.user$;
  message = '';

  ngOnInit(): void {
    this.subjectService.message$.subscribe((message) => {
      this.message = message;
    });
  }
}
