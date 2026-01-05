import { ApiProperty } from '@nestjs/swagger';
import {
  ArrayNotEmpty,
  IsArray,
  IsNotEmpty,
  IsUUID,
  ValidateNested,
} from 'class-validator';

export class ProductPartial {
  @ApiProperty({
    example: '7a0a0a0a-0a0a-0a0a-0a0a-0a0a0a0a0a0a',
    description: 'the product id',
  })
  @IsUUID()
  @IsNotEmpty()
  id: string;
}

export class CreateOrderDto {
  @ApiProperty({
    example: '7a0a0a0a-0a0a-0a0a-0a0a-0a0a0a0a0a0a',
    description: 'The id of the user',
  })
  @IsUUID()
  @IsNotEmpty()
  userId: string;

  @ApiProperty({
    example: [{ id: '7a0a0a0a-0a0a-0a0a-0a0a-0a0a0a0a0a0a' }],
    description: 'The products id in the order',
  })
  @IsArray()
  @IsNotEmpty()
  @ArrayNotEmpty()
  @ValidateNested({ each: true })
  products: ProductPartial[]; //no son products, solo los id
}
