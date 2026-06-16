import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChildOnpush } from './child-onpush';

describe('ChildOnpush', () => {
  let component: ChildOnpush;
  let fixture: ComponentFixture<ChildOnpush>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChildOnpush],
    }).compileComponents();

    fixture = TestBed.createComponent(ChildOnpush);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
