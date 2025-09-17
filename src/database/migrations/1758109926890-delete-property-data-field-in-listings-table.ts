import { MigrationInterface, QueryRunner, TableColumn } from 'typeorm';

export class RemovePropertyDataFromListings1758107890123
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropColumn('listings', 'property_data');
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.addColumn(
      'listings',
      new TableColumn({
        name: 'property_data',
        type: 'jsonb',
        isNullable: true,
      }),
    );
  }
}
