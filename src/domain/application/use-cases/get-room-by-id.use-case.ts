import { Injectable } from '@nestjs/common';
import { Either, left, right } from 'src/core/types/either';
import { RoomsRepository } from '../repositories/rooms.repository';
import { Room } from 'src/domain/enterprise/entities/room.entity';

interface GetRoomByIdUseCaseRequest {
  readonly id: string;
}

type GetRoomByIdUseCaseResponse = Either<
  Error,
  {
    room: Room;
  }
>;

@Injectable()
export class GetRoomByIdUseCase {
  constructor(private roomsRepository: RoomsRepository) {}

  async execute({
    id,
  }: GetRoomByIdUseCaseRequest): Promise<GetRoomByIdUseCaseResponse> {
    const room = await this.roomsRepository.findById(id);

    if (!room) return left(new Error());

    return right({ room });
  }
}
