import { Guest } from './guest';
import { Room } from './room';

export interface Reservation {
  reservationId: number;
  guest: Guest;
  rooms: Room[];
  checkInDate: string;
  checkOutDate: string;
  numberOfGuests: number;
  totalAmount: number;
  status: string;
}