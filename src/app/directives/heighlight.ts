import { Directive } from '@angular/core';
import { HostListener } from '@angular/core';
import { ElementRef } from '@angular/core';

@Directive({
  selector: '[appHeighlight]',
})
export class Heighlight {
  constructor(private element: ElementRef) {}

  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.element.nativeElement.style.backgroundColor = '#e3f2fd';

    this.element.nativeElement.style.transform = 'scale(1.03)';
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.element.nativeElement.style.backgroundColor = 'white';

    this.element.nativeElement.style.transform = 'scale(1)';
  }
}
