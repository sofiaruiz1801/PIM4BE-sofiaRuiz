import { MigrationInterface, QueryRunner } from 'typeorm';

export class ChangeName1757618670431 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "products" RENAME COLUMN "name" TO "productName";`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "products" RENAME COLUMN "productName" TO "name";`,
    );
  }
}
