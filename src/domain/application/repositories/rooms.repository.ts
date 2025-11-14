import { Injectable } from '@nestjs/common';
import { Room, RoomStatus } from 'src/domain/enterprise/entities/room.entity';

@Injectable()
export abstract class RoomsRepository {
  abstract create(room: Room): Promise<void>;
  abstract findById(id: string): Promise<Room | null>;
  abstract findManyByStatus(statuses: RoomStatus[]): Promise<Room[]>;
}
