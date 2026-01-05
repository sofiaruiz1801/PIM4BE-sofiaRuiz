import {
  Column,
  Entity,
  JoinColumn,
  ManyToMany,
  ManyToOne,
  PrimaryColumn,
} from 'typeorm';
import { v4 as uuid } from 'uuid';
import { Categories } from '../../categories/entities/categories.entity';
import { OrderDetails } from '../../orders/entities/orderDetails.entity';

@Entity({
  name: 'products',
})
export class Products {
  @PrimaryColumn('uuid')
  id: string = uuid();

  @Column({
    type: 'varchar',
    length: 50,
    nullable: false,
    unique: true,
  })
  name: string;

  @Column({
    type: 'text',
    nullable: false,
  })
  description: string;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: false,
  })
  price: number;

  @Column({
    type: 'int',
    nullable: false,
  })
  stock: number;

  @Column({
    type: 'text',
    default:
      'https://i.pinimg.com/564x/df/e6/7a/dfe67a0103a6bce52c0ca9d7f2e6a3b9.jpg',
  })
  imgUrl: string;

  @ManyToOne(() => Categories, (category) => category.products)
  @JoinColumn({ name: 'category_id' })
  category: Categories;

  @ManyToMany(() => OrderDetails, (orderDetail) => orderDetail.products)
  orderDetail: OrderDetails[];

  @Column({
    type: 'boolean',
    default: true,
  })
  isActive: boolean;
}
