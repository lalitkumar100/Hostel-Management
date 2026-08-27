import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { Room } from '../../../models/room';
import { RoomService } from '../../../services/room.service';

@Component({
  selector: 'app-room-view',
  imports: [RouterLink],
  templateUrl: './room-view.component.html',
  styleUrl: './room-view.component.css'
})
export class RoomViewComponent {

  room: Room | undefined;

  constructor(
    private route: ActivatedRoute,
    private roomService: RoomService
  ) {

    const id = Number(
      this.route.snapshot.paramMap.get('id')
    );

    this.room =
      this.roomService.getRoomById(id);
  }
}