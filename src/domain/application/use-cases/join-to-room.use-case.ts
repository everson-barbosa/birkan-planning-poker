import { Either, left, right } from 'src/core/types/either';
import { HashComparer } from 'src/domain/application/cryptography/hash-comparer';
import { Injectable } from '@nestjs/common';
import { Room } from 'src/domain/enterprise/entities/room.entity';
import { Player } from 'src/domain/enterprise/entities/player.entity';
import { RoomsRepository } from '../repositories/rooms.repository';
import { ResourceNotFoundError } from './errors/resource-not-found.error';
import { ActionNotAllowedError } from './errors/action-not-allowed.error';

interface JoinToRoomUseCaseRequest {
  readonly roomId: string;
  readonly password?: string;
  readonly playerId: string;
  readonly playerName: string;
}

type JoinToRoomUseCaseResponse = Either<
  ResourceNotFoundError | ActionNotAllowedError,
  {
    room: Room;
    player: Player;
  }
>;

@Injectable()
export class JoinToRoomUseCase {
  constructor(
    private hashComparer: HashComparer,
    private roomsRepository: RoomsRepository,
  ) {}

  async execute({
    roomId,
    password = '',
    playerId,
    playerName,
  }: JoinToRoomUseCaseRequest): Promise<JoinToRoomUseCaseResponse> {
    const player = Player.create({
      id: playerId,
      name: playerName,
      isAdmin: false,
    });

    const room = await this.roomsRepository.findById(roomId);

    if (!room) {
      return left(new ResourceNotFoundError());
    }

    if (room.password) {
      const isMatchesPassword = await this.hashComparer.compare(
        password,
        room.password,
      );

      if (!isMatchesPassword) {
        return left(new ActionNotAllowedError());
      }
    }

    room.playerJoin(player);

    return right({ room, player });
  }
}
