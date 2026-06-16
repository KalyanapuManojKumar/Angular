import { Component, computed, effect, signal } from '@angular/core';

@Component({
  selector: 'app-signals-demo',
  imports: [],
  templateUrl: './signals-demo.html',
  styleUrl: './signals-demo.css',
})
export class SignalsDemo {
  readonly count = signal(0);

  readonly user = signal({
    name: 'Manoj',
    role: 'Angular Developer',
  });

  readonly fullProfile = computed(() => {
    return `${this.user().name}
    - ${this.user().role}
    (${this.count()} clicks)`;
  });

  readonly readonlyCount = this.count.asReadonly();

  constructor() {
    effect(() => {
      console.log('Count Changed:', this.count());
    });

    effect(() => {
      console.log('User Changed:', this.user());
    });
  }

  increment(): void {
    this.count.update((value) => value + 1);
  }

  decrement(): void {
    this.count.update((value) => value - 1);
  }

  reset(): void {
    this.count.set(0);
  }

  changeUser(): void {
    this.user.update((user) => ({
      ...user,

      name: 'Angular Expert',
    }));
  }

  updateRole(): void {
    this.user.update((user) => ({
      ...user,

      role: 'Senior Frontend Engineer',
    }));
  }

  updateName(event: Event): void {
    const input = event.target as HTMLInputElement;

    this.user.update((user) => ({
      ...user,

      name: input.value,
    }));
  }
}
