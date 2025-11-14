import { Topic } from 'src/domain/enterprise/entities/topic.entity';

export class TopicPresenter {
  static toHttp(topic: Topic) {
    return {
      id: topic.id,
      title: topic.title,
      description: topic.description,
      status: topic.status,
    };
  }
}
