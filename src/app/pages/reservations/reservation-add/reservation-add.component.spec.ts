import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReservationAddComponent } from './reservation-add.component';

describe('ReservationAddComponent', () => {
  let component: ReservationAddComponent;
  let fixture: ComponentFixture<ReservationAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReservationAddComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ReservationAddComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
