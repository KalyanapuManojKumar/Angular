import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailsRoute } from './details-route';

describe('DetailsRoute', () => {
  let component: DetailsRoute;
  let fixture: ComponentFixture<DetailsRoute>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailsRoute],
    }).compileComponents();

    fixture = TestBed.createComponent(DetailsRoute);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
