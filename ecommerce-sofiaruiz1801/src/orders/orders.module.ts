import { Module } from '@nestjs/common';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Orders } from './entities/orders.entity';
import { OrderDetails } from './entities/orderDetails.entity';
import { Users } from 'src/Users/entities/users.entity';
import { Products } from 'src/Products/entities/products.entity';
// import { OrdersRepository } from './orders.repository';
// import { UsersRepository } from 'src/Users/users.repository';
// import { ProductsRepository } from 'src/Products/products.repository';
import { Categories } from 'src/categories/entities/categories.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Orders,
      OrderDetails,
      Users,
      Products,
      Categories,
    ]),
  ],
  controllers: [OrdersController],
  providers: [OrdersService],
})
export class OrdersModule {}
