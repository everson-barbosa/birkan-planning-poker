import { Module } from '@nestjs/common';
import { PlanningPokerGateway } from './gateways/planning-poker.gateway';
import { DatabaseModule } from 'src/infra/database/database.module';
import { CreateRoomUseCase } from 'src/domain/application/use-cases/create-room.use-case';
import { FetchRoomsUseCase } from 'src/domain/application/use-cases/fetch-rooms.use-case';
import { JoinToRoomUseCase } from 'src/domain/application/use-cases/join-to-room.use-case';
import { AddTopicToRoomUseCase } from 'src/domain/application/use-cases/add-topic-to-room.use-case';
import { CryptographyModule } from '../cryptography/cryptography.module';

@Module({
  imports: [CryptographyModule, DatabaseModule],
  providers: [
    CreateRoomUseCase,
    FetchRoomsUseCase,
    JoinToRoomUseCase,
    AddTopicToRoomUseCase,
    PlanningPokerGateway,
  ],
})
export class HttpModule {}
