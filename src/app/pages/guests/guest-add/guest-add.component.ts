import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { Guest } from '../../../models/guest';
import { GuestService } from '../../../services/guest.service';

@Component({
  selector: 'app-guest-add',
  imports: [FormsModule, RouterLink],
  templateUrl: './guest-add.component.html',
  styleUrl: './guest-add.component.css'
})
export class GuestAddComponent {

  guest: Guest = {
    guestId: 0,
    name: '',
    email: '',
    phone: ''
  };

  constructor(
    private guestService: GuestService,
    private router: Router
  ) {}

  saveGuest(): void {

    const guests = this.guestService.getGuests();

    this.guest.guestId = guests.length > 0
      ? Math.max(...guests.map(g => g.guestId)) + 1
      : 1;

    this.guestService.addGuest(this.guest);

    this.router.navigate(['/guests']);
  }
}