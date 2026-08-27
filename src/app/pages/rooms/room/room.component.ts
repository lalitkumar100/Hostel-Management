import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Room } from '../../../models/room';
import { RoomService } from '../../../services/room.service';

@Component({
  selector: 'app-room',
  imports: [RouterLink],
  templateUrl: './room.component.html',
  styleUrl: './room.component.css'
})
export class RoomComponent {

  rooms: Room[] = [];

  constructor(private roomService: RoomService) {
    this.loadRooms();
  }

  loadRooms(): void {
    this.rooms = this.roomService.getRooms();
  }

  deleteRoom(id: number): void {

    const confirmed = confirm(
      'Are you sure you want to delete this room?'
    );

    if (confirmed) {
      this.roomService.deleteRoom(id);
      this.loadRooms();
    }
  }
}