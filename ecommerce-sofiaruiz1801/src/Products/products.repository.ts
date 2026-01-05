// import {
//   BadRequestException,
//   Injectable,
//   NotFoundException,
// } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
// import { productDto } from 'src/Products/DTOs/productsDto';
// import { Products } from './entities/products.entity';
// import { Repository } from 'typeorm';
// import { Categories } from '../categories/entities/categories.entity';
// import * as data from '../assets/data.json';

// @Injectable()
// export class ProductsRepository {
//   constructor(
//     @InjectRepository(Products)
//     private productsRepository: Repository<Products>,
//     @InjectRepository(Categories)
//     private categoriesRepository: Repository<Categories>,
//   ) {}
//   async getAllProducts(page: number, limit: number): Promise<Products[]> {
//     const products = await this.productsRepository.find({
//       relations: {
//         category: true,
//       },
//     });
//     const start = (page - 1) * limit;
//     const end = start + limit;
//     const productsPage = products.slice(start, end);
//     return productsPage;
//   }

//   async getProductById(id: string): Promise<Products | undefined> {
//     const products = await this.productsRepository.find();
//     const productId = products.find((product) => product.id === id);
//     if (!productId) throw new NotFoundException('Product not found');
//     return productId;
//   }
//   async addProducts() {
//     const categories = await this.categoriesRepository.find();
//     await Promise.all(
//       data.map(async (element) => {
//         const category = categories.find(
//           (category) => category.name === element.category,
//         );
//         if (!category)
//           throw new NotFoundException(
//             'Category not found, please load categories first',
//           );
//         const product = new Products();
//         product.name = element.name;
//         product.description = element.description;
//         product.price = element.price;
//         product.stock = element.stock;
//         product.category = category;

//         await this.productsRepository
//           .createQueryBuilder()
//           .insert()
//           .into(Products)
//           .values(product)
//           .orUpdate(['description', 'price', 'stock'], ['name'])
//           .execute();
//       }),
//     );
//     return 'Productos añadidos';
//   }

//   async createProduct(product: productDto): Promise<Products> {
//     const { name, description, price, stock, category, imgUrl } = product;

//     const categoryEntity = await this.categoriesRepository.findOne({
//       where: { name: category },
//     });
//     if (!categoryEntity) throw new NotFoundException('Category not found');

//     const existingProduct = await this.productsRepository.findOne({
//       where: { name },
//     });
//     if (existingProduct)
//       throw new BadRequestException('Product already exists');

//     const newProduct = new Products();
//     newProduct.name = name;
//     newProduct.description = description;
//     newProduct.price = price;
//     newProduct.stock = stock;
//     newProduct.imgUrl = imgUrl;

//     await this.productsRepository.save(newProduct);

//     return newProduct;
//   }

//   async updateProduct(
//     id: string,
//     productData: Partial<Products>,
//   ): Promise<Products | null> {
//     const product = await this.productsRepository.findOneBy({ id });

//     if (!product) throw new NotFoundException('Product not found');

//     await this.productsRepository.update(id, productData);

//     return await this.productsRepository.findOneBy({ id });
//   }

//   async deleteProduct(id: string): Promise<string> {
//     const product = await this.productsRepository.findOneBy({ id });
//     if (!product) throw new NotFoundException('Product not found');

//     await this.productsRepository.delete(id);
//     return id;
//   }
// }
