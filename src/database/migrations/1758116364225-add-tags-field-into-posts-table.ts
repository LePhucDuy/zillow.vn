import { MigrationInterface, QueryRunner, TableColumn } from 'typeorm';

export class AddTagsFieldIntoPostsTable1758116364225
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.addColumn(
      'posts',
      new TableColumn({
        name: 'tags',
        type: 'text',
        isArray: true,
        isNullable: true,
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropColumn('posts', 'tags');
  }
}
