import { UseFilters, UseGuards } from '@nestjs/common';
import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  WebSocketServer,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { RoomPresenter } from 'src/infra/http/presenters/room.presenter';
import { SocketExceptionFilter } from '../filters/socket-exception.filter';
import { PlayerPresenter } from '../presenters/player.presenter';
import type { CreateRoomDto } from '../dtos/create-room.dto';
import type { JoinToRoomDto } from '../dtos/join-to-room.dto';
import type { AddTopicToRoomDto } from '../dtos/add-topic-to-room.dto';
import { TopicPresenter } from '../presenters/topic.presenter';
import { CurrentUser } from 'src/infra/auth/current-user';
import { CreateRoomUseCase } from 'src/domain/application/use-cases/create-room.use-case';
import { FetchRoomsUseCase } from 'src/domain/application/use-cases/fetch-rooms.use-case';
import { JoinToRoomUseCase } from 'src/domain/application/use-cases/join-to-room.use-case';
import { AddTopicToRoomUseCase } from 'src/domain/application/use-cases/add-topic-to-room.use-case';
import type { UserPayload } from 'src/infra/auth/jwt.strategy';
import { JwtAuthGuard } from 'src/infra/auth/jwt.guard';

@UseFilters(new SocketExceptionFilter())
@WebSocketGateway({
  cors: {
    origin: 'http://localhost:5173',
    credentials: true,
  },
})
export class PlanningPokerGateway {
  constructor(
    private createRoomUseCase: CreateRoomUseCase,
    private fetchRoomsUseCase: FetchRoomsUseCase,
    private joinToRoomUseCase: JoinToRoomUseCase,
    private addTopicToRoomUseCase: AddTopicToRoomUseCase,
  ) {}

  @WebSocketServer()
  server: Server;

  @UseGuards(JwtAuthGuard)
  @SubscribeMessage('room:list')
  async listAllRoom(@CurrentUser() user: UserPayload) {
    const result = await this.fetchRoomsUseCase.execute();

    console.log(user);

    if (result.isRight()) {
      return result.value.rooms.map(RoomPresenter.toPublicHttp);
    }
  }

  @UseGuards(JwtAuthGuard)
  @SubscribeMessage('room:create')
  async createRoom(@MessageBody() { title, password, author }: CreateRoomDto) {
    const result = await this.createRoomUseCase.execute({
      title,
      password,
      author,
    });

    if (result.isRight()) {
      this.server.emit('room:created', RoomPresenter.toHttp(result.value.room));
    }
  }

  @UseGuards(JwtAuthGuard)
  @SubscribeMessage('room:join')
  async joinToRoom(
    @MessageBody() { roomId, password, player }: JoinToRoomDto,
    @ConnectedSocket() client: Socket,
  ) {
    const result = await this.joinToRoomUseCase.execute({
      roomId,
      password,
      playerId: player.id,
      playerName: player.name,
    });

    if (result.isRight()) {
      await client.join(roomId);

      client
        .to(roomId)
        .emit('room:joined', PlayerPresenter.toHttp(result.value.player));

      return RoomPresenter.toHttp(result.value.room);
    }
  }

  @UseGuards(JwtAuthGuard)
  @SubscribeMessage('room:topic:add')
  async addTopicToRoom(
    @MessageBody() { playerId, roomId, title, description }: AddTopicToRoomDto,
    @ConnectedSocket() client: Socket,
  ) {
    const result = await this.addTopicToRoomUseCase.execute({
      playerId,
      roomId,
      description,
      title,
    });

    if (result.isRight()) {
      client
        .to(roomId)
        .emit('room:topic:add', TopicPresenter.toHttp(result.value.topic));
    }
  }
}
