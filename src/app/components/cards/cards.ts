import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
interface AngularTopic {
  title: string;
  description: string;
  route: string;
}

@Component({
  selector: 'app-cards',
  imports: [RouterLink],
  templateUrl: './cards.html',
  styleUrl: './cards.css',
})
export class Cards {
  topics: AngularTopic[] = [
    {
      title: 'Data Binding',
      description: 'Interpolation, Property, Event and Two-Way Binding',
      route: '/data-binding',
    },
    {
      title: 'Directives',
      description: 'Structural and Attribute Directives',
      route: '/directives',
    },
    {
      title: 'Pipes',
      description: 'Built-in and Custom Pipes',
      route: '/pipes',
    },
    {
      title: 'Services',
      description: 'Dependency Injection and Shared State',
      route: '/services',
    },
    {
      title: 'HTTP Client',
      description: 'GET, POST, PUT, PATCH and DELETE',
      route: '/http',
    },
    {
      title: 'RxJS',
      description: 'Observable, Subject and Operators',
      route: '/rxjs',
    },
    {
      title: 'Forms',
      description: 'Reactive and Template Driven Forms',
      route: '/forms',
    },
    {
      title: 'Lifecycle Hooks',
      description: 'Angular Component Lifecycle',
      route: '/hooks',
    },
    {
      title: 'Routes',
      description: 'Angular Routes Parameters Queries',
      route: '/routes',
    },
    {
      title: 'Guards',
      description: 'Angular Guards CanActivate CanDeactivate CanMatch',
      route: '/guards',
    },
    {
      title: 'Guards CanDeactivate',
      description: 'Angular CanDeactivate',
      route: '/guards/profile',
    },
    {
      title: 'Guards CanMatch',
      description: 'Angular CanMatch',
      route: '/guards/admin',
    },
    {
      title: 'Resolvers',
      description: 'Angular Resolvers',
      route: '/resolver',
    },
    {
      title: 'Change-Detection',
      description: 'Angular Change Detection OnPush Default',
      route: '/change-detection',
    },
    {
      title: 'Signals',
      description: 'Angular Signals',
      route: '/signals',
    },
    {
      title: 'NgRx',
      description: 'Angular NgRx',
      route: '/ngrx',
    },
  ];
}
