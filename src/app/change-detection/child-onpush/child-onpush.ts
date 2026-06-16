import { Component } from '@angular/core';
import { ChangeDetectionStrategy } from '@angular/core';
import { Input } from '@angular/core';

@Component({
  selector: 'app-child-onpush',
  imports: [],
  templateUrl: './child-onpush.html',
  styleUrl: './child-onpush.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChildOnpush {
  @Input({ required: true })
  user!: {
    name: string;
  };

  constructor() {
    console.log('OnPush Component Created');
  }

  ngOnChanges() {
    console.log('OnPush ngOnChanges');
  }

  ngDoCheck() {
    console.log('OnPush ngDoCheck');
  }
}
