import { Injectable } from '@angular/core';
import { Room } from '../models/room';

@Injectable({
  providedIn: 'root'
})
export class RoomService {

  private rooms: Room[] = [
    {
      roomId: 1,
      roomNumber: '101',
      roomType: 'Single',
      pricePerNight: 2500,
      capacity: 1,
      status: 'AVAILABLE'
    },
    {
      roomId: 2,
      roomNumber: '102',
      roomType: 'Double',
      pricePerNight: 4000,
      capacity: 2,
      status: 'AVAILABLE'
    },
    {
      roomId: 3,
      roomNumber: '103',
      roomType: 'Deluxe',
      pricePerNight: 6000,
      capacity: 3,
      status: 'BOOKED'
    },
    {
      roomId: 4,
      roomNumber: '104',
      roomType: 'Suite',
      pricePerNight: 9000,
      capacity: 4,
      status: 'AVAILABLE'
    }
  ];

  getRooms(): Room[] {
    return this.rooms;
  }

  getRoomById(id: number): Room | undefined {
    return this.rooms.find(room => room.roomId === id);
  }

  addRoom(room: Room): void {
    this.rooms.push(room);
  }

  updateRoom(room: Room): void {
    const index = this.rooms.findIndex(
      existingRoom => existingRoom.roomId === room.roomId
    );

    if (index !== -1) {
      this.rooms[index] = room;
    }
  }

  deleteRoom(id: number): void {
    this.rooms = this.rooms.filter(
      room => room.roomId !== id
    );
  }
}