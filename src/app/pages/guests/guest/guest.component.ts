import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Guest } from '../../../models/guest';
import { GuestService } from '../../../services/guest.service';

@Component({
  selector: 'app-guest',
  imports: [RouterLink],
  templateUrl: './guest.component.html',
  styleUrl: './guest.component.css'
})
export class GuestComponent {

  guests: Guest[] = [];

  constructor(private guestService: GuestService) {
    this.loadGuests();
  }

  loadGuests(): void {
    this.guests = this.guestService.getGuests();
  }

  deleteGuest(id: number): void {

    const confirmed = confirm(
      'Are you sure you want to delete this guest?'
    );

    if (confirmed) {
      this.guestService.deleteGuest(id);
      this.loadGuests();
    }
  }
}