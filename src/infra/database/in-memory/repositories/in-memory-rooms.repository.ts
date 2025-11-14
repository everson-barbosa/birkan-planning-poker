/* eslint-disable @typescript-eslint/require-await */
import { Injectable } from '@nestjs/common';
import { RoomsRepository } from 'src/domain/application/repositories/rooms.repository';
import { Room, RoomStatus } from 'src/domain/enterprise/entities/room.entity';

@Injectable()
export class InMemoryRoomsRepository implements RoomsRepository {
  private rooms: Room[] = [];

  async create(room: Room): Promise<void> {
    this.rooms.push(room);
  }

  async findById(id: string): Promise<Room | null> {
    const room = this.rooms.find((room) => room.id === id);

    if (!room) return null;

    return room;
  }

  async findManyByStatus(statuses: RoomStatus[]): Promise<Room[]> {
    return this.rooms.filter((room) => statuses.includes(room.status));
  }
}
