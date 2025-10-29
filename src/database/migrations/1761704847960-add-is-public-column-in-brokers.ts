import { MigrationInterface, QueryRunner, TableColumn } from 'typeorm';

export class AddIsPublicColumnInBrokers1761704847960
  implements MigrationInterface
{
  private tableName = 'brokers';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.addColumn(
      this.tableName,
      new TableColumn({
        name: 'is_public',
        type: 'boolean',
        default: false,
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropColumn(this.tableName, 'is_public');
  }
}
