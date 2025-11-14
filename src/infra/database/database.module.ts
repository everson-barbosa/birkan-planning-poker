import { Module } from '@nestjs/common';
import { RoomsRepository } from 'src/domain/application/repositories/rooms.repository';
import { InMemoryRoomsRepository } from './in-memory/repositories/in-memory-rooms.repository';

@Module({
  imports: [],
  providers: [
    {
      provide: RoomsRepository,
      useClass: InMemoryRoomsRepository,
    },
  ],
  exports: [RoomsRepository],
})
export class DatabaseModule {}
