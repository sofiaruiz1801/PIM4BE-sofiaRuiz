import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto } from 'src/Users/DTOs/CreateUser.dto';
import { Users } from 'src/Users/entities/users.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { UsersService } from 'src/Users/users.service';
import { UserNoPasswordDto } from 'src/Users/DTOs/userNoPassword';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Users)
    private usersRepository: Repository<Users>,
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}
  async signUpService(user: CreateUserDto): Promise<UserNoPasswordDto> {
    const password = user.password;
    const confirmPassword = user.confirmPassword;
    if (password !== confirmPassword) {
      throw new BadRequestException('Passwords do not match');
    }
    const hushedPassword = await bcrypt.hash(password, 10);
    if (!hushedPassword) {
      throw new BadRequestException('Error hashing password');
    }

    user.password = hushedPassword;
    return await this.usersService.createUserService(user);
  }
  async signInService(email: string, password: string) {
    if (!email || !password) throw new BadRequestException('Bad credentials');

    const user = await this.usersRepository.findOneBy({ email });
    if (!user) throw new BadRequestException('Bad credentials');

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) throw new BadRequestException('Bad credentials');
    const token = this.jwtService.sign({
      id: user.id,
      email: user.email,
      name: user.name,
      roles: user.roles,
    });
    return { acces_token: token };
  }
}
