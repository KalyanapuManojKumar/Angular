import { Component } from '@angular/core';
import {
  DatePipe,
  UpperCasePipe,
  LowerCasePipe,
  CurrencyPipe,
  TitleCasePipe,
  PercentPipe,
  SlicePipe,
  DecimalPipe,
  JsonPipe,
} from '@angular/common';
import { TruncatePipe } from '../truncate-pipe';

@Component({
  selector: 'app-pipes-demo',
  imports: [
    DatePipe,
    UpperCasePipe,
    LowerCasePipe,
    CurrencyPipe,
    TitleCasePipe,
    PercentPipe,
    SlicePipe,
    DecimalPipe,
    JsonPipe,
    TruncatePipe,
  ],
  templateUrl: './pipes-demo.html',
  styleUrl: './pipes-demo.css',
})
export class PipesDemo {
  fullName = 'manoj kumar';

  today = new Date();

  salary = 75000;

  percentage = 0.85;

  angularVersion = {
    framework: 'Angular',
    version: 20,
    language: 'TypeScript',
  };

  technologies = ['Angular', 'React', 'Node.js', 'MongoDB', 'TypeScript'];

  amount = 1234567.891;
}
