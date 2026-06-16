import { Injectable } from '@angular/core';
import { Subject, BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SubjectService {
  private readonly messageSubject = new Subject<string>();
  readonly message$ = this.messageSubject.asObservable();

  private readonly behaviourSubject = new BehaviorSubject<string>('Guest User');
  readonly user$ = this.behaviourSubject.asObservable();

  behaviourSubjectMessage(name: string): void {
    this.behaviourSubject.next(name);
  }

  sendMessage(message: string): void {
    this.messageSubject.next(message);
  }
}
