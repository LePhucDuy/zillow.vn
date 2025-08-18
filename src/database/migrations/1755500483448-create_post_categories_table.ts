import { MigrationInterface, QueryRunner, Table, TableIndex } from 'typeorm';

export class CreatePostCategoriesTable1755500483448
  implements MigrationInterface
{
  tableName = 'post_categories';
  slugIndex = 'IDX_POST_CATEGORIES_SLUG';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: this.tableName,
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
            unsigned: true,
          },
          {
            name: 'name',
            type: 'varchar',
          },
          {
            name: 'slug',
            type: 'varchar',
            isUnique: true,
          },
        ],
      }),
    );

    await queryRunner.createIndex(
      this.tableName,
      new TableIndex({
        name: this.slugIndex,
        columnNames: ['slug'],
      }),
    );

    await queryRunner.query(`
      INSERT INTO ${this.tableName} (id, name, slug ) VALUES
          (1, 'Tin tức', 'tin-tuc');
      `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropIndex(this.tableName, this.slugIndex);
    await queryRunner.dropTable(this.tableName);
  }
}
