import { MigrationInterface, QueryRunner, TableColumn } from 'typeorm';

export class AddBrokerSlug1761718647096 implements MigrationInterface {
  private tableName = 'brokers';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.addColumns(this.tableName, [
      new TableColumn({
        name: 'slug',
        type: 'varchar',
        isUnique: true,
        isNullable: true,
      }),
    ]);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropColumn(this.tableName, 'slug');
  }
}
