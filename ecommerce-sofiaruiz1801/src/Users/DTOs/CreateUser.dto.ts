import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsEmpty,
  IsNotEmpty,
  IsNumber,
  IsString,
  Length,
  Matches,
} from 'class-validator';
import { Role } from 'src/Auth/roles.enum';
export class CreateUserDto {
  @ApiProperty({
    example: 'Juan Perez',
    description: 'The name of the user, must be at least 3 characters',
  })
  @IsNotEmpty()
  @IsString()
  @Length(3, 80)
  name: string;

  @IsNotEmpty()
  age: number;

  @ApiProperty({
    example: 'example@mail.com',
    description: 'The email of the user, must be a valid email',
  })
  @IsNotEmpty()
  @IsEmail()
  email: string;

  @ApiProperty({
    example: 'Pasword!&64',
    description:
      'The password of the user, must be at least 8 characters and contain at least one uppercase letter, one lowercase letter, one number, and one special character',
  })
  @IsNotEmpty()
  @IsString()
  @Length(8, 15)
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/, {
    message:
      'La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula, un número y un carácter especial.',
  })
  password: string;

  @ApiProperty({
    example: 'Pasword!&64',
    description:
      'The password of the user, must be at least 8 characters and contain at least one uppercase letter, one lowercase letter, one number, and one special character. Must be the same as the password field',
  })
  @IsNotEmpty()
  @IsString()
  @Length(8, 15)
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/, {
    message:
      'La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula, un número y un carácter especial.',
  })
  confirmPassword: string;

  @ApiProperty({
    example: 1234568925,
    description: 'The phone number of the user, must be a number',
  })
  @IsNotEmpty()
  @IsNumber()
  phone: number;

  @ApiProperty({
    example: 'Argentina',
    description:
      'The country of the user, must be a string at least 5 characters',
  })
  @IsNotEmpty()
  @IsString()
  @Length(5, 20)
  country?: string;

  @ApiProperty({
    example: 'Calle 123',
    description:
      'The address of the user, must be a string at least 3 characters',
  })
  @IsNotEmpty()
  @IsString()
  @Length(3, 80)
  address: string;

  @ApiProperty({
    example: 'Buenos Aires',
    description: 'The city of the user, must be a string at least 5 characters',
  })
  @IsString()
  @Length(5, 20)
  city?: string;

  @ApiProperty({
    example: ['user'],
    description: 'The users role, must be empty',
  })
  @IsEmpty()
  roles?: Role;
}
