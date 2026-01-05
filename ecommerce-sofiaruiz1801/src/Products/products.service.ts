import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateProductDto } from './DTOs/createProductsDto';
import { Products } from './entities/products.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Categories } from 'src/categories/entities/categories.entity';
import * as data from '../assets/data.json';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Products)
    private productsRepository: Repository<Products>,
    @InjectRepository(Categories)
    private categoriesRepository: Repository<Categories>,
  ) {}

  async getProducts(page: number, limit: number): Promise<Products[]> {
    const products = await this.productsRepository.find({
      relations: {
        category: true,
      },
    });
    const start = (page - 1) * limit;
    const end = start + limit;
    const productsPage = products.slice(start, end);
    return productsPage;
  }
  async getProductByIdService(id: string): Promise<Products | undefined> {
    const products = await this.productsRepository.find();
    const productId = products.find((product) => product.id === id);
    if (!productId) throw new NotFoundException('Product not found');
    return productId;
  }
  async addProdcuts() {
    const categories = await this.categoriesRepository.find();
    await Promise.all(
      data.map(async (element) => {
        const category = categories.find(
          (category) => category.name === element.category,
        );
        if (!category)
          throw new NotFoundException(
            'Category not found, please load categories first',
          );
        const product = new Products();
        product.name = element.name;
        product.description = element.description;
        product.price = element.price;
        product.stock = element.stock;
        product.category = category;

        await this.productsRepository
          .createQueryBuilder()
          .insert()
          .into(Products)
          .values(product)
          .orUpdate(['description', 'price', 'stock'], ['name'])
          .execute();
      }),
    );
    return 'Productos añadidos';
  }
  async createProductService(product: CreateProductDto): Promise<Products> {
    const categoryName = product.category;

    const productCategory = await this.categoriesRepository.findOne({
      where: { name: categoryName },
    });
    if (!productCategory) throw new NotFoundException('Category not found');

    const productName = product.name;
    const existingProduct = await this.productsRepository.findOne({
      where: { name: productName },
    });
    if (existingProduct)
      throw new BadRequestException('Product already exists');

    const newProduct = new Products();
    newProduct.name = productName;
    newProduct.description = product.description;
    newProduct.price = product.price;
    newProduct.stock = product.stock;
    newProduct.imgUrl = product.imgUrl;
    newProduct.category = productCategory;

    await this.productsRepository.save(newProduct);

    return newProduct;
  }
  async updateProductService(
    id: string,
    productData: Partial<Products>,
  ): Promise<Products | null> {
    const product = await this.productsRepository.findOneBy({ id });

    if (!product) throw new NotFoundException('Product not found');

    await this.productsRepository.update(id, productData);

    return await this.productsRepository.findOneBy({ id });
  }
  async deleteProductService(id: string): Promise<string> {
    const product = await this.productsRepository.findOneBy({ id });
    if (!product) throw new NotFoundException('Product not found');

    product.isActive = false;
    return 'Product deleted';
  }
}
