// import { Injectable } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
// import { Categories } from 'src/categories/entities/categories.entity';
// import { Repository } from 'typeorm';
// import * as data from '../assets/data.json';

// @Injectable()
// export class CategoriesRepository {
//   constructor(
//     @InjectRepository(Categories)
//     private categoriesRepository: Repository<Categories>,
//   ) {}

//   // async getAllCategories() {
//   //   return await this.categoriesRepository.find();
//   // }

//   async seeder() {
//     const categories: Set<string> = new Set<string>(
//       data.map((element) => element.category),
//     );
//     const categoriesArray: string[] = Array.from(categories);

//     const categoriesToInsert = categoriesArray.map((category) => ({
//       name: category,
//     }));

//     await this.categoriesRepository.upsert(categoriesToInsert, ['name']);

//     return 'Categorias añadidas';
//   }
// }
