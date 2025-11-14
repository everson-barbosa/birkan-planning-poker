import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './jwt.strategy';
import { EnvService } from 'src/infra/env/env.service';
import { JwtModule } from '@nestjs/jwt';
import { EnvModule } from 'src/infra/env/env.module';

@Module({
  imports: [
    PassportModule,
    JwtModule.registerAsync({
      global: true,
      imports: [EnvModule],
      inject: [EnvService],
      useFactory: (env: EnvService) => {
        const publicKey = env.get('JWT_PUBLIC_KEY');

        return {
          publicKey: Buffer.from(publicKey, 'base64'),
        };
      },
    }),
  ],
  providers: [JwtStrategy, EnvService],
})
export class AuthModule {}
