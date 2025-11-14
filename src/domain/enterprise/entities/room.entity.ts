import { randomUUID } from 'node:crypto';
import { Player } from './player.entity';
import { Optional } from 'src/core/types/optional';
import { Topic } from './topic.entity';

export type RoomStatus = 'IDLE' | 'RUNNING' | 'FINISHED';

interface RoomProps {
  readonly id: string;
  readonly title: string;
  readonly status: RoomStatus;
  readonly createdAt: Date;
  readonly password: string | null;
  readonly players: Player[];
  readonly topics: Topic[];
}

export class Room {
  private props: RoomProps;

  constructor(props: RoomProps) {
    this.props = props;
  }

  get id(): string {
    return this.props.id;
  }

  get title(): string {
    return this.props.title;
  }

  get isPublic(): boolean {
    return !this.props.password;
  }

  get status(): RoomStatus {
    return this.props.status;
  }

  get password(): string | null {
    return this.props.password;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  get players(): Player[] {
    return this.props.players;
  }

  get topics(): Topic[] {
    return this.props.topics;
  }

  get owner(): Player | null {
    const owner = this.props.players.find((player) => player.isAdmin);

    return owner || null;
  }

  playerJoin(player: Player) {
    const isPlayerOnRoom = this.checkIfPlayerIsOnRoom(player.id);

    if (isPlayerOnRoom) return;

    this.props.players.push(player);
  }

  playerLeft(playerId: string) {
    const indexOfPlayer = this.props.players.findIndex(
      (player) => player.id === playerId,
    );

    if (!indexOfPlayer) return;

    this.props.players.splice(indexOfPlayer, 1);
  }

  checkIfPlayerIsOnRoom(playerId: string) {
    return this.props.players.some((player) => player.id === playerId);
  }

  addTopic(topic: Topic) {
    this.props.topics.push(topic);
  }

  static create(props: Optional<RoomProps, 'id' | 'password' | 'createdAt'>) {
    const room = new Room({
      ...props,
      id: props?.id ?? randomUUID(),
      password: props?.password ?? null,
      createdAt: new Date(),
    });

    return room;
  }
}
