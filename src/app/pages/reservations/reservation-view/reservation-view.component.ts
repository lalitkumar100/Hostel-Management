import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { Reservation } from '../../../models/reservation';
import { ReservationService } from '../../../services/reservation.service';

@Component({
  selector: 'app-reservation-view',
  imports: [RouterLink],
  templateUrl: './reservation-view.component.html',
  styleUrl: './reservation-view.component.css'
})
export class ReservationViewComponent {

  reservation: Reservation | undefined;

  constructor(
    private route: ActivatedRoute,
    private reservationService: ReservationService
  ) {

    const id = Number(
      this.route.snapshot.paramMap.get('id')
    );

    this.reservation =
      this.reservationService.getReservationById(id);
  }

  getNights(): number {

  if (!this.reservation) {
    return 0;
  }

  const checkIn =
    new Date(this.reservation.checkInDate);

  const checkOut =
    new Date(this.reservation.checkOutDate);

  const difference =
    checkOut.getTime() - checkIn.getTime();

  return Math.ceil(
    difference / (1000 * 60 * 60 * 24)
  );
}
}