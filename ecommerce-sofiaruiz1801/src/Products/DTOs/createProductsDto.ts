import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString, Length } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateProductDto {
  @ApiProperty({
    example: 'Mouse Logitech G Pro',
    description: 'The name of the product, must be at least 3 characters',
  })
  @IsNotEmpty()
  @IsString()
  @Length(3, 20)
  name: string;

  @ApiProperty({
    example: 'A great mouse',
    description: 'The description of the product',
  })
  @IsNotEmpty()
  @IsString()
  @Length(3, 80)
  description: string;

  @ApiProperty({
    example: 59.99,
    description: 'The price of the product, it must be a number',
  })
  @IsNotEmpty()
  @Type(() => Number)
  @IsNumber()
  price: number;

  @ApiProperty({
    example: 12,
    description: 'The stock of the product, it must be a interger',
  })
  @IsNotEmpty()
  @Type(() => Number)
  @IsNumber()
  stock: number;

  @ApiProperty({
    example: 'mouse',
    description: 'The category of the product, it can only have one category',
  })
  @IsNotEmpty()
  @IsString()
  category: string;

  @ApiProperty({
    example: 'https://example.com/image.jpg',
    description: 'The url of the image of the product',
  })
  @IsString()
  imgUrl: string;
}
