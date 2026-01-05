import { Injectable, NotFoundException } from '@nestjs/common';
import { CloudinaryRepository } from './cloudinary.repository';
import { InjectRepository } from '@nestjs/typeorm';
import { Products } from 'src/Products/entities/products.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CloudinaryService {
  constructor(
    private readonly cloudinaryRepository: CloudinaryRepository,
    @InjectRepository(Products)
    private readonly productsRepository: Repository<Products>,
  ) {}

  async uploadImage(file: Express.Multer.File, id: string) {
    const product = await this.productsRepository.findOneBy({ id });

    if (!product) throw new NotFoundException('Product not found');
    const uploadResponse = await this.cloudinaryRepository.uploadImage(file);
    console.log(uploadResponse.secure_url);

    await this.productsRepository.update(id, {
      imgUrl: uploadResponse.secure_url,
    });
    return await this.productsRepository.findOneBy({ id });
  }
}
