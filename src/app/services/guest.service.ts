import { Injectable } from '@angular/core';
import { Guest } from '../models/guest';

@Injectable({
  providedIn: 'root'
})
export class GuestService {

  private guests: Guest[] = [
    {
      guestId: 1,
      name: 'John',
      email: 'john@gmail.com',
      phone: '9876543210'
    },
    {
      guestId: 2,
      name: 'Alice',
      email: 'alice@gmail.com',
      phone: '9876543211'
    },
    {
      guestId: 3,
      name: 'Bob',
      email: 'bob@gmail.com',
      phone: '9876543212'
    }
  ];

  getGuests(): Guest[] {
    return this.guests;
  }

  getGuestById(id: number): Guest | undefined {
    return this.guests.find(
      guest => guest.guestId === id
    );
  }

  addGuest(guest: Guest): void {
    this.guests.push(guest);
  }

  updateGuest(guest: Guest): void {
    const index = this.guests.findIndex(
      existingGuest => existingGuest.guestId === guest.guestId
    );

    if (index !== -1) {
      this.guests[index] = guest;
    }
  }

  deleteGuest(id: number): void {
    this.guests = this.guests.filter(
      guest => guest.guestId !== id
    );
  }
}