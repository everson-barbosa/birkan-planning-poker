import { Room } from 'src/domain/enterprise/entities/room.entity';
import { PlayerPresenter } from './player.presenter';
import { TopicPresenter } from './topic.presenter';

export class RoomPresenter {
  static toHttp(room: Room) {
    return {
      id: room.id,
      title: room.title,
      isPublic: room.isPublic,
      createdAt: room.createdAt.toISOString(),
      players: room.players.map(PlayerPresenter.toHttp),
      topics: room.topics.map(TopicPresenter.toHttp),
    };
  }

  static toPublicHttp(room: Room) {
    return {
      id: room.id,
      title: room.title,
      isPublic: room.isPublic,
      createdAt: room.createdAt.toISOString(),
      players: room.players.map(PlayerPresenter.toHttp),
    };
  }
}
