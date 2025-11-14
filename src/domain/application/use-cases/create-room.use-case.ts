import { Injectable } from '@nestjs/common';
import { Either, right } from 'src/core/types/either';
import { Room } from 'src/domain/enterprise/entities/room.entity';
import { RoomsRepository } from '../repositories/rooms.repository';
import { Player } from 'src/domain/enterprise/entities/player.entity';

interface CreateRoomUseCaseRequest {
  readonly title: string;
  readonly password?: string;
  readonly author: {
    readonly id: string;
    readonly name: string;
  };
}

type CreateRoomUseCaseResponse = Either<
  null,
  {
    room: Room;
  }
>;

@Injectable()
export class CreateRoomUseCase {
  constructor(private roomsRepository: RoomsRepository) {}

  async execute({
    title,
    password,
    author,
  }: CreateRoomUseCaseRequest): Promise<CreateRoomUseCaseResponse> {
    const authorPlayer = Player.create({
      id: author.id,
      name: author.name,
      isAdmin: true,
    });

    const room = Room.create({
      title,
      password,
      players: [authorPlayer],
      topics: [],
      status: 'IDLE',
    });

    await this.roomsRepository.create(room);

    return right({ room });
  }
}
