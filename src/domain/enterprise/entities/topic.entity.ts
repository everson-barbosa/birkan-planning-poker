import { randomUUID } from 'node:crypto';
import { Optional } from 'src/core/types/optional';

export type TopicStatus = 'IDLE' | 'RUNNING' | 'FINISHED';

interface TopicProps {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly status: TopicStatus;
}

export class Topic {
  private props: TopicProps;

  constructor(props: TopicProps) {
    this.props = props;
  }

  get id() {
    return this.props.id;
  }

  get title() {
    return this.props.title;
  }

  get description() {
    return this.props.description;
  }

  get status() {
    return this.props.status;
  }

  static create(props: Optional<TopicProps, 'id'>) {
    const topic = new Topic({
      ...props,
      id: props?.id ?? randomUUID(),
    });

    return topic;
  }
}
