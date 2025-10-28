import { MigrationInterface, QueryRunner, TableColumn } from 'typeorm';

export class AddVideoLinksFieldIntoListingTable1761614381852
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.addColumn(
      'listings',
      new TableColumn({
        name: 'video_links',
        type: 'varchar',
        isArray: true,
        isNullable: true,
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropColumn('listings', 'video_links');
  }
}
