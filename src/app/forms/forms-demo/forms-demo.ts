import { Component } from '@angular/core';
import { ReactiveForms } from '../reactive-forms/reactive-forms';
import { TemplateForms } from '../template-forms/template-forms';

@Component({
  selector: 'app-forms-demo',
  imports: [ReactiveForms, TemplateForms],
  templateUrl: './forms-demo.html',
  styleUrl: './forms-demo.css',
})
export class FormsDemo {}
