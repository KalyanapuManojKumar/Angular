import { Component, inject } from '@angular/core';
import { Observable, scan } from 'rxjs';
import { SubjectService } from '../subject';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-rxjs-demo',
  imports: [AsyncPipe],
  templateUrl: './rxjs-demo.html',
  styleUrl: './rxjs-demo.css',
})
export class RxjsDemo {
  private readonly subjectService = inject(SubjectService);
  observableMessages: string[] = [];

  messages$ = this.subjectService.message$.pipe(
    scan((messages, message) => [...messages, message], [] as string[]),
  );

  user$ = this.subjectService.user$;

  createObservable(): void {
    this.observableMessages = [];

    const observable = new Observable<string>((observer) => {
      observer.next('Angular');

      observer.next('RxJS');

      observer.next('Observable');

      observer.complete();
    });

    observable.subscribe({
      next: (value) => {
        this.observableMessages.push(value);
      },
    });
  }

  sendSubjectMessage(message: string): void {
    if (!message.trim()) {
      return;
    }

    this.subjectService.sendMessage(message);
  }

  updateUser(user: string): void {
    if (!user.trim()) {
      return;
    }

    this.subjectService.behaviourSubjectMessage(user);
  }
}
