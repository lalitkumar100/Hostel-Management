import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';


import { Room } from '../../../models/room';
import { RoomService } from '../../../services/room.service';

@Component({
  selector: 'app-room-add',
  imports: [FormsModule, RouterLink ],
  templateUrl: './room-add.component.html',
  styleUrl: './room-add.component.css'
})
export class RoomAddComponent {

  room: Room = {
    roomId: 0,
    roomNumber: '',
    roomType: 'Single',
    pricePerNight: 0,
    capacity: 1,
    status: 'AVAILABLE'
  };

  constructor(
    private roomService: RoomService,
    private router: Router
  ) {}

  saveRoom(): void {

    const rooms = this.roomService.getRooms();

    const newId = rooms.length > 0
      ? Math.max(...rooms.map(room => room.roomId)) + 1
      : 1;

    this.room.roomId = newId;

    this.roomService.addRoom(this.room);

    this.router.navigate(['/rooms']);
  }
}