import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { Guest } from '../../../models/guest';
import { Room } from '../../../models/room';
import { Reservation } from '../../../models/reservation';

import { GuestService } from '../../../services/guest.service';
import { RoomService } from '../../../services/room.service';
import { ReservationService } from '../../../services/reservation.service';

@Component({
  selector: 'app-reservation-add',
  imports: [FormsModule, RouterLink],
  templateUrl: './reservation-add.component.html',
  styleUrl: './reservation-add.component.css'
})
export class ReservationAddComponent {

  guests: Guest[] = [];

  rooms: Room[] = [];

  selectedGuestId: number = 0;

  selectedRooms: Room[] = [];

  checkInDate: string = '';

  checkOutDate: string = '';

  numberOfGuests: number = 1;

  nights: number = 0;

  totalAmount: number = 0;

  constructor(
    private guestService: GuestService,
    private roomService: RoomService,
    private reservationService: ReservationService,
    private router: Router
  ) {

    this.guests =
      this.guestService.getGuests();

    this.rooms =
      this.roomService.getRooms()
        .filter(room => room.status === 'AVAILABLE');

  }

  toggleRoom(room: Room): void {

    const alreadySelected =
      this.selectedRooms.some(
        selectedRoom =>
          selectedRoom.roomId === room.roomId
      );

    if (alreadySelected) {

      this.selectedRooms =
        this.selectedRooms.filter(
          selectedRoom =>
            selectedRoom.roomId !== room.roomId
        );

    } else {

      this.selectedRooms.push(room);

    }

    this.calculateTotal();
  }

  isRoomSelected(room: Room): boolean {

    return this.selectedRooms.some(
      selectedRoom =>
        selectedRoom.roomId === room.roomId
    );

  }

  calculateTotal(): void {

    if (!this.checkInDate || !this.checkOutDate) {
      this.nights = 0;
      this.totalAmount = 0;
      return;
    }

    const checkIn =
      new Date(this.checkInDate);

    const checkOut =
      new Date(this.checkOutDate);

    const difference =
      checkOut.getTime() -
      checkIn.getTime();

    this.nights =
      Math.ceil(
        difference /
        (1000 * 60 * 60 * 24)
      );

    if (this.nights <= 0) {

      this.nights = 0;
      this.totalAmount = 0;

      return;
    }

    const totalPerNight =
      this.selectedRooms.reduce(
        (total, room) =>
          total + room.pricePerNight,
        0
      );

    this.totalAmount =
      totalPerNight * this.nights;
  }

  createReservation(): void {

    if (this.selectedGuestId === 0) {
      alert('Please select a guest');
      return;
    }

    if (this.selectedRooms.length === 0) {
      alert('Please select at least one room');
      return;
    }

    if (!this.checkInDate || !this.checkOutDate) {
      alert('Please select check-in and check-out dates');
      return;
    }

    if (this.nights <= 0) {
      alert('Check-out date must be after check-in date');
      return;
    }

    const guest =
      this.guests.find(
        g => g.guestId === this.selectedGuestId
      );

    if (!guest) {
      alert('Guest not found');
      return;
    }

    const reservations =
      this.reservationService.getReservations();

    const reservationId =
      reservations.length > 0
        ? Math.max(
            ...reservations.map(
              r => r.reservationId
            )
          ) + 1
        : 1;

    const reservation: Reservation = {

      reservationId: reservationId,

      guest: guest,

      rooms: this.selectedRooms,

      checkInDate: this.checkInDate,

      checkOutDate: this.checkOutDate,

      numberOfGuests: this.numberOfGuests,

      totalAmount: this.totalAmount,

      status: 'CONFIRMED'

    };

    this.reservationService
      .addReservation(reservation);

    this.router.navigate(['/reservations']);
  }
}