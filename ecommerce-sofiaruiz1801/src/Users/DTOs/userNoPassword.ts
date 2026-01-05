import { PickType } from '@nestjs/mapped-types';

import { Users } from '../entities/users.entity';

export class UserNoPasswordDto extends PickType(Users, [
  'email',
  'name',
  'address',
  'phone',
  'country',
  'city',
  'orders',
  'roles',
]) {}
