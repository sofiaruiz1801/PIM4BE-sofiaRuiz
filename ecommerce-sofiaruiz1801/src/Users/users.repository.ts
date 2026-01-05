// import { Injectable, NotFoundException } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
// import { UserNoPasswordDto } from 'src/Users/DTOs/userNoPassword';
// import { Users } from './entities/users.entity';
// import { Repository } from 'typeorm';
// import { CreateUserDto } from './DTOs/CreateUser.dto';

// @Injectable()
// export class UsersRepository {
//   constructor(
//     @InjectRepository(Users)
//     private usersRepository: Repository<Users>,
//   ) {}
//   async getAllUsers(page: number, limit: number): Promise<UserNoPasswordDto[]> {
//     const start = (page - 1) * limit;
//     const end = start + limit;

//     const users = await this.usersRepository.find();
//     const usersPage = users.slice(start, end);
//     // eslint-disable-next-line @typescript-eslint/no-unused-vars
//     return usersPage.map(({ password, ...userNoPasword }) => userNoPasword);
//   }

//   async getUserById(id: string): Promise<UserNoPasswordDto | undefined> {
//     const userId = await this.usersRepository.findOne({
//       where: { id },
//       relations: { orders: true },
//     });

//     if (!userId) return undefined;

//     // eslint-disable-next-line @typescript-eslint/no-unused-vars
//     const { password, ...usuarioNoPassword } = userId;
//     return usuarioNoPassword;
//   }

//   async createUser(userData: CreateUserDto): Promise<string> {
//     const newUser = new Users();
//     newUser.email = userData.email;
//     newUser.name = userData.name;
//     newUser.password = userData.password;
//     newUser.address = userData.address;
//     newUser.phone = userData.phone;
//     newUser.country = userData.country;
//     newUser.city = userData.city;

//     await this.usersRepository.save(newUser);

//     return newUser.id;
//   }

//   async getUserByEmail(email: string): Promise<Users | null> {
//     const user = await this.usersRepository.findOneBy({ email });
//     return user;
//   }
//   async updateUser(
//     id: string,
//     userData: Partial<CreateUserDto>,
//   ): Promise<string> {
//     const user = await this.usersRepository.findOneBy({ id });

//     if (!user) throw new NotFoundException('User not found');

//     await this.usersRepository.update(id, userData);

//     return user.id;
//   }

//   async deleteUser(id: string): Promise<string> {
//     const userId = await this.usersRepository.findOneBy({ id });

//     if (!userId) throw new NotFoundException('User not found');
//     userId.isActive = false;
//     await this.usersRepository.save(userId);

//     return id;
//   }
// }
