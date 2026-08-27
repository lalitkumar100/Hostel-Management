import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Reservation } from '../../../models/reservation';
import { ReservationService } from '../../../services/reservation.service';

@Component({
  selector: 'app-reservation',
  imports: [RouterLink],
  templateUrl: './reservation.component.html',
  styleUrl: './reservation.component.css'
})
export class ReservationComponent {

  reservations: Reservation[] = [];

  constructor(
    private reservationService: ReservationService
  ) {
    this.loadReservations();
  }

  loadReservations(): void {
    this.reservations =
      this.reservationService.getReservations();
  }
}