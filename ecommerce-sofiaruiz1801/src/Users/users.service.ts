import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
// import { UsersRepository } from './users.repository';
import { CreateUserDto } from './DTOs/CreateUser.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Users } from './entities/users.entity';
import { UserNoPasswordDto } from './DTOs/userNoPassword';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(Users)
    private usersRepository: Repository<Users>,
  ) {}
  async getUsers(page: number, limit: number): Promise<UserNoPasswordDto[]> {
    const start = (page - 1) * limit;
    const end = start + limit;

    const users = await this.usersRepository.find();
    const usersPage = users.slice(start, end);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    return usersPage.map(({ password, ...userNoPasword }) => userNoPasword);
  }
  async createUserService(data: CreateUserDto) {
    const findUser = await this.usersRepository.findOne({
      where: { email: data.email },
    });
    if (findUser) throw new BadRequestException('User already exists');
    const newUser = new Users();
    newUser.email = data.email;
    newUser.name = data.name;
    newUser.age = data.age;
    newUser.password = data.password;
    newUser.address = data.address;
    newUser.phone = data.phone;
    newUser.country = data.country;
    newUser.city = data.city;

    await this.usersRepository.save(newUser);

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...userNoPassword } = newUser;

    return userNoPassword;
  }
  async getUserByIdService(id: string): Promise<UserNoPasswordDto | undefined> {
    const userId = await this.usersRepository.findOne({
      where: { id },
      relations: { orders: true },
    });

    if (!userId) throw new NotFoundException('User does not exist');

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...usuarioNoPassword } = userId;
    return usuarioNoPassword;
  }

  async deleteUserService(id: string): Promise<string> {
    const userId = await this.usersRepository.findOneBy({ id });

    if (!userId) throw new NotFoundException('User not found');
    userId.isActive = false;
    await this.usersRepository.save(userId);

    return id;
  }
  async updateUserService(
    id: string,
    data: Partial<CreateUserDto>,
  ): Promise<string> {
    const user = await this.usersRepository.findOneBy({ id });

    if (!user) throw new NotFoundException('User not found');

    await this.usersRepository.update(id, data);

    return user.id;
  }
}
