import { Injectable } from '@angular/core';
import { Reservation } from '../models/reservation';

@Injectable({
  providedIn: 'root'
})
export class ReservationService {

  private reservations: Reservation[] = [];

  getReservations(): Reservation[] {
    return this.reservations;
  }

  getReservationById(id: number): Reservation | undefined {
    return this.reservations.find(
      reservation => reservation.reservationId === id
    );
  }

  addReservation(reservation: Reservation): void {
    this.reservations.push(reservation);
  }
}