import { Module } from '@nestjs/common';
import { BcryptHasher } from './bcrypt/bcrypt-hasher';
import { HashComparer } from 'src/domain/application/cryptography/hash-comparer';
import { HashGenerator } from 'src/domain/application/cryptography/hash-generator';

@Module({
  providers: [
    {
      provide: HashComparer,
      useClass: BcryptHasher,
    },
    {
      provide: HashGenerator,
      useClass: BcryptHasher,
    },
  ],
  exports: [HashComparer, HashGenerator],
})
export class CryptographyModule {}
