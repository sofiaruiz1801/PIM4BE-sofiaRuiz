// import { Injectable, NotFoundException } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
// import { Orders } from './entities/orders.entity';
// import { Repository } from 'typeorm';
// import { Products } from 'src/Products/entities/products.entity';
// import { OrderDetails } from './entities/orderDetails.entity';
// import { CreateOrderDto } from './DTO/createOrder.dto';
// import { Users } from 'src/Users/entities/users.entity';

// @Injectable()
// export class OrdersRepository {
//   constructor(
//     @InjectRepository(Orders)
//     private ordersRepository: Repository<Orders>,

//     @InjectRepository(OrderDetails)
//     private orderDetailsRepository: Repository<OrderDetails>,

//     @InjectRepository(Products)
//     private productsRepository: Repository<Products>,

//     @InjectRepository(Users)
//     private usersRepository: Repository<Users>,
//   ) {}
//   async createOrder(data: CreateOrderDto) {
//     const user = await this.usersRepository.findOneBy({ id: data.userId });

//     if (!user) throw new NotFoundException('User not found');

//     //creo la orden
//     const order = new Orders();
//     order.user = user;
//     order.date = new Date();

//     await this.ordersRepository.save(order);

//     let total = 0;
//     //creo el array de productos
//     const productsArray: Products[] = await Promise.all(
//       data.products.map(async (product) => {
//         const productId = await this.productsRepository.findOneBy({
//           id: product.id,
//         });

//         if (!productId) throw new NotFoundException('Product not found');

//         //sumo el total de la orden
//         total += Number(productId.price);

//         //actualizo el stock
//         await this.productsRepository.update(
//           { id: product.id },
//           { stock: productId.stock - 1 },
//         );
//         return productId;
//       }),
//     );
//     //creo el detalle de la orden
//     const orderDetail = new OrderDetails();
//     orderDetail.order = order;
//     orderDetail.price = Number(total);
//     orderDetail.products = productsArray;

//     await this.orderDetailsRepository.save(orderDetail);

//     //devuelve la orden de compra con la lista de productos
//     return await this.ordersRepository.find({
//       where: { id: order.id },
//       relations: { orderDetails: { products: true } },
//     });
//   }

//   async getOrder(id: string): Promise<Orders> {
//     const order = await this.ordersRepository.findOne({
//       where: { id },
//       relations: {
//         orderDetails: {
//           products: true,
//         },
//       },
//     });
//     if (!order) throw new NotFoundException('Order not found');
//     return order;
//   }
// }
