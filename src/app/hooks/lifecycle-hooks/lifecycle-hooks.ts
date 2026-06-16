import { Component } from '@angular/core';
import { Input,SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-lifecycle-hooks',
  imports: [],
  templateUrl: './lifecycle-hooks.html',
  styleUrl: './lifecycle-hooks.css',
})
export class LifecycleHooks {
  @Input() userName = '';

  logs: string[] = [];

  constructor() {
    this.addLog('Constructor Executed ');
    console.log('First method called when component instance is created. Dependency Injection happens here.')
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.addLog('ngOnChanges Executed');
    console.log('ngOnChanges Runs whenever an @Input() value changes. Runs before ngOnInit()')
    console.log('Changes:', changes);
  }

  ngOnInit(): void {
    this.addLog('ngOnInit Executed');
    console.log('ngOnInit Runs once after Angular initializes component data.')
  }

  ngDoCheck(): void {
    this.addLog('ngDoCheck Executed');
    console.log("ngDoCheck Runs during every change detection cycle.")
  }

  ngAfterContentInit(): void {
    this.addLog('ngAfterContentInit Executed');
    console.log("ngAfterContentInit Runs once after projected content (ng-content) is initialized.")
  }

  ngAfterContentChecked(): void {
    this.addLog('ngAfterContentChecked Executed');
    console.log('ngAterContentChecked Runs every time projected content is checked.')
  }

  ngAfterViewInit(): void {
    this.addLog('ngAfterViewInit Executed');
    console.log('ngAfterViewInit Runs once after component view and child views are initialized.')
  }

  ngAfterViewChecked(): void {
    this.addLog('ngAfterViewChecked Executed');
    console.log('ngAfterViewChecked Runs every time component view is checked.')
  }

  ngOnDestroy(): void {
    console.log('Runs just before Angular destroys the component. Used to unsubscribe Observables and clean resources.');
  }

  private addLog(message: string): void {

    const timestamp = new Date().toLocaleTimeString();

    this.logs.unshift(
      `${timestamp} - ${message}`
    );

    console.log(message);
  }
}
