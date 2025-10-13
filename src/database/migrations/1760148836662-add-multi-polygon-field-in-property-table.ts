import { MigrationInterface, QueryRunner, TableColumn } from 'typeorm';

export class AddMultiPolygonFieldInPropertyTable1760148836662
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.addColumns('properties', [
      new TableColumn({
        name: 'multi_polygon',
        type: 'jsonb',
        isNullable: true,
      }),
    ]);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropColumn('properties', 'multi_polygon');
  }
}
