import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
  TableIndex,
} from 'typeorm';

export class CreatePostsTable1755500654488 implements MigrationInterface {
  tableName = 'posts';
  postCategoriesTableName = 'post_categories';
  postSlugIndex = 'IDX_POST_SLUG';
  postCategoryFK = 'FK_POST_CATEGORY';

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
            name: 'title',
            type: 'varchar',
          },
          {
            name: 'slug',
            type: 'varchar',
            isUnique: true,
          },
          {
            name: 'post_category_id',
            type: 'int',
            isNullable: true,
          },
          {
            name: 'excerpt',
            type: 'text',
          },
          {
            name: 'content',
            type: 'text',
          },
          {
            name: 'keywords',
            type: 'text',
            isNullable: true,
          },
          {
            name: 'view_count',
            type: 'int',
            default: 0,
          },
          {
            name: 'featured_image',
            type: 'varchar',
            isNullable: true,
          },
          {
            name: 'is_featured',
            type: 'boolean',
            default: false,
          },
          {
            name: 'status',
            type: 'varchar(24)',
            default: "'draft'",
          },
          {
            name: 'created_at',
            type: 'timestamptz',
            default: 'CURRENT_TIMESTAMP',
          },
          {
            name: 'updated_at',
            type: 'timestamptz',
            isNullable: true,
          },
        ],
      }),
    );

    await queryRunner.createForeignKey(
      this.tableName,
      new TableForeignKey({
        name: this.postCategoryFK,
        columnNames: ['post_category_id'],
        referencedTableName: this.postCategoriesTableName,
        referencedColumnNames: ['id'],
        onDelete: 'SET NULL',
      }),
    );

    await queryRunner.createIndex(
      this.tableName,
      new TableIndex({
        name: this.postSlugIndex,
        columnNames: ['slug'],
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropIndex(this.tableName, this.postSlugIndex);
    await queryRunner.dropForeignKey(this.tableName, this.postCategoryFK);
    await queryRunner.dropTable(this.tableName);
  }
}
