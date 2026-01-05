import { Injectable } from '@nestjs/common';
// import { CategoriesRepository } from './categories.repository';
import { Categories } from './entities/categories.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as data from '../assets/data.json';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Categories)
    private categoriesRepository: Repository<Categories>,
  ) {}

  async getCategories() {
    return await this.categoriesRepository.find();
  }
  async seeder() {
    const categories: Set<string> = new Set<string>(
      data.map((element) => element.category),
    );
    const categoriesArray: string[] = Array.from(categories);

    const categoriesToInsert = categoriesArray.map((category) => ({
      name: category,
    }));

    await this.categoriesRepository.upsert(categoriesToInsert, ['name']);

    return 'Categorias añadidas';
  }
}
