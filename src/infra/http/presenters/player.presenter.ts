import { Player } from 'src/domain/enterprise/entities/player.entity';

export class PlayerPresenter {
  static toHttp(player: Player) {
    return {
      id: player.id,
      name: player.name,
      isOwner: player.isAdmin,
    };
  }
}
