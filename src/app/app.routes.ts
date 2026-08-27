import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'rooms',
    pathMatch: 'full'
  },

  // Rooms
  {
    path: 'rooms',
    loadComponent: () =>
      import('./pages/rooms/room/room.component')
        .then(m => m.RoomComponent)
  },

  {
    path: 'rooms/add',
    loadComponent: () =>
      import('./pages/rooms/room-add/room-add.component')
        .then(m => m.RoomAddComponent)
  },

  {
    path: 'rooms/view/:id',
    loadComponent: () =>
      import('./pages/rooms/room-view/room-view.component')
        .then(m => m.RoomViewComponent)
  },

  {
    path: 'rooms/edit/:id',
    loadComponent: () =>
      import('./pages/rooms/room-edit/room-edit.component')
        .then(m => m.RoomEditComponent)
  },

  // Guests
  {
    path: 'guests',
    loadComponent: () =>
      import('./pages/guests/guest/guest.component')
        .then(m => m.GuestComponent)
  },

  {
    path: 'guests/add',
    loadComponent: () =>
      import('./pages/guests/guest-add/guest-add.component')
        .then(m => m.GuestAddComponent)
  },

  {
    path: 'guests/view/:id',
    loadComponent: () =>
      import('./pages/guests/guest-view/guest-view.component')
        .then(m => m.GuestViewComponent)
  },

  {
    path: 'guests/edit/:id',
    loadComponent: () =>
      import('./pages/guests/guest-edit/guest-edit.component')
        .then(m => m.GuestEditComponent)
  },

  // Reservations
  {
    path: 'reservations',
    loadComponent: () =>
      import('./pages/reservations/reservation/reservation.component')
        .then(m => m.ReservationComponent)
  },

  {
    path: 'reservations/add',
    loadComponent: () =>
      import('./pages/reservations/reservation-add/reservation-add.component')
        .then(m => m.ReservationAddComponent)
  },

  {
    path: 'reservations/view/:id',
    loadComponent: () =>
      import('./pages/reservations/reservation-view/reservation-view.component')
        .then(m => m.ReservationViewComponent)
  },

  // Unknown URL
  {
    path: '**',
    redirectTo: 'rooms'
  }
];