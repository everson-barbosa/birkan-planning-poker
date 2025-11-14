import { Injectable } from '@nestjs/common';
import { Either, left, right } from 'src/core/types/either';
import { ResourceNotFoundError } from './errors/resource-not-found.error';
import { ActionNotAllowedError } from './errors/action-not-allowed.error';
import { RoomsRepository } from '../repositories/rooms.repository';
import { Topic } from 'src/domain/enterprise/entities/topic.entity';

interface AddTopicToRoomUseCaseRequest {
  readonly playerId: string;
  readonly roomId: string;
  readonly title: string;
  readonly description: string;
}

type AddTopicToRoomUseCaseResponse = Either<
  ResourceNotFoundError | ActionNotAllowedError,
  {
    topic: Topic;
  }
>;

@Injectable()
export class AddTopicToRoomUseCase {
  constructor(private roomsRepository: RoomsRepository) {}

  async execute({
    playerId,
    roomId,
    title,
    description,
  }: AddTopicToRoomUseCaseRequest): Promise<AddTopicToRoomUseCaseResponse> {
    const room = await this.roomsRepository.findById(roomId);

    if (!room) return left(new ResourceNotFoundError());

    const isRoomFinished = room.status === 'FINISHED';

    if (isRoomFinished) return left(new Error());

    const isRoomOwner = room.owner?.id === playerId;

    if (!isRoomOwner) {
      return left(new ActionNotAllowedError());
    }

    const topic = Topic.create({ title, description, status: 'IDLE' });

    room.addTopic(topic);

    return right({ topic });
  }
}
