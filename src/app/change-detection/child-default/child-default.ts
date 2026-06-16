import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-child-default',
  imports: [],
  templateUrl: './child-default.html',
  styleUrl: './child-default.css',
})
export class ChildDefault {
  @Input({ required: true })
  user!: {
    name: string;
  };

  constructor() {
    console.log('Default');
  }

  ngOnChanges() {
    console.log('Default ngOnChanges');
  }

  ngDoCheck() {
    console.log('Default ngDoCheck');
  }
}
