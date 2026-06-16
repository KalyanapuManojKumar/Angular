import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChildDefault } from './child-default';

describe('ChildDefault', () => {
  let component: ChildDefault;
  let fixture: ComponentFixture<ChildDefault>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChildDefault],
    }).compileComponents();

    fixture = TestBed.createComponent(ChildDefault);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
