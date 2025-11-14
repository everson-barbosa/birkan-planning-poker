import { randomUUID } from 'node:crypto';
import { Optional } from 'src/core/types/optional';

interface PlayerProps {
  readonly id: string;
  readonly name: string;
  readonly isAdmin: boolean;
}

export class Player {
  private props: PlayerProps;

  constructor(props: PlayerProps) {
    this.props = props;
  }

  get id(): string {
    return this.props.id;
  }

  get name(): string {
    return this.props.name;
  }

  get isAdmin(): boolean {
    return this.props.isAdmin;
  }

  static create(props: Optional<PlayerProps, 'id'>) {
    const id = props?.id ?? randomUUID();

    const player = new Player({ ...props, id });

    return player;
  }
}
