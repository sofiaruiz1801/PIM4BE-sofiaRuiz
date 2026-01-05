import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
// import { UsersRepository } from 'src/Users/users.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Users } from 'src/Users/entities/users.entity';
import { UsersService } from 'src/Users/users.service';

@Module({
  imports: [TypeOrmModule.forFeature([Users])],
  controllers: [AuthController],
  providers: [AuthService, UsersService],
  exports: [],
})
export class AuthModule {}
