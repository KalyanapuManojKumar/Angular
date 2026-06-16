import { Component } from '@angular/core';
import { ChildOnpush } from '../child-onpush/child-onpush';
import { ChildDefault } from '../child-default/child-default';

@Component({
  selector: 'app-parent-component',
  imports: [ChildDefault, ChildOnpush],
  templateUrl: './parent-component.html',
  styleUrl: './parent-component.css',
})
export class ParentComponent {
  user = {
    name: 'Manoj',
  };
  count = 0;

  mutateObject(): void {
    this.user.name = 'Angular ' + this.count;
  }

  replaceObject(): void {
    this.user = {
      ...this.user,

      name: 'Angular ' + this.count,
    };
  }

  increment(): void {
    this.count++;
  }
}
