import { Injectable } from '@nestjs/common';
import { Either, right } from 'src/core/types/either';
import { Room } from 'src/domain/enterprise/entities/room.entity';
import { RoomsRepository } from '../repositories/rooms.repository';

type FetchRoomsUseCaseResponse = Either<
  null,
  {
    readonly rooms: Room[];
  }
>;

@Injectable()
export class FetchRoomsUseCase {
  constructor(private roomsRepository: RoomsRepository) {}

  async execute(): Promise<FetchRoomsUseCaseResponse> {
    const rooms = await this.roomsRepository.findManyByStatus([
      'IDLE',
      'RUNNING',
    ]);

    return right({ rooms });
  }
}
