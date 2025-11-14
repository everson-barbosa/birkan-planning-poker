import { randomUUID } from 'node:crypto';
import { Optional } from 'src/core/types/optional';

export enum LogType {
  PLAYER_JOINED_ROOM = 'PLAYER_JOINED_ROOM',
  PLAYER_LEFTED_ROOM = 'PLAYER_LEFTED_ROOM',
}

interface LogProps {
  readonly id: string;
  readonly type: LogType;
  readonly payload: string;
}

export class Log {
  private props: LogProps;

  constructor(props: LogProps) {
    this.props = props;
  }

  get id() {
    return this.props.id;
  }

  get type() {
    return this.props.type;
  }

  static create(props: Optional<LogProps, 'id'>) {
    const log = new Log({
      ...props,
      id: props?.id ?? randomUUID(),
    });

    return log;
  }
}
