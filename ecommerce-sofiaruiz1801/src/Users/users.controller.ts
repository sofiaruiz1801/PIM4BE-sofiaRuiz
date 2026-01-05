import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { UsersService } from './users.service';
import type { CreateUserDto } from 'src/Users/DTOs/CreateUser.dto';
import { AuthGuard } from 'src/Auth/guards/auth.guard';
import { Roles } from 'src/Decorators/rols.decorator';
import { Role } from 'src/Auth/roles.enum';
import { RolesGuard } from 'src/Auth/guards/roles.guard';
import { ApiBearerAuth } from '@nestjs/swagger';

@Controller('Users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @ApiBearerAuth()
  @HttpCode(200)
  @Get()
  @Roles(Role.ADMIN) //agrega a la metadata el rol admin
  @UseGuards(AuthGuard, RolesGuard)
  //peticion get a localhost:3000/users?page=1&limit=5
  getAllUsers(@Query('page') page: string, @Query('limit') limit: string) {
    if (page && limit) {
      return this.usersService.getUsers(Number(page), Number(limit));
    }
    return this.usersService.getUsers(1, 5);
  }

  @ApiBearerAuth()
  @HttpCode(200)
  @Get(':id')
  @UseGuards(AuthGuard)
  getUserById(@Param('id', ParseUUIDPipe) id: string) {
    return this.usersService.getUserByIdService(id);
  }

  @ApiBearerAuth()
  @HttpCode(200)
  @Put(':id')
  @UseGuards(AuthGuard)
  updateUser(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() user: Partial<CreateUserDto>,
  ) {
    return this.usersService.updateUserService(id, user);
  }

  @ApiBearerAuth()
  @HttpCode(200)
  @Delete(':id')
  @UseGuards(AuthGuard)
  deleteUser(@Param('id', ParseUUIDPipe) id: string) {
    return this.usersService.deleteUserService(id);
  }
}
