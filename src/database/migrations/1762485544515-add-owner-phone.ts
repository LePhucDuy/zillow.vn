import { MigrationInterface, QueryRunner, TableColumn } from 'typeorm';

export class AddOwnerPhone1762485544515 implements MigrationInterface {
  private tableName = 'property_owners';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.addColumns(this.tableName, [
      new TableColumn({
        name: 'phone',
        type: 'varchar',
        isNullable: true,
      }),
    ]);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropColumn(this.tableName, 'phone');
  }
}
