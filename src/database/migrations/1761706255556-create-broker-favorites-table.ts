import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class CreateBrokerFavoritesTable1761706255556
  implements MigrationInterface
{
  tableName = 'broker_favorites';
  userTableName = 'users';
  brokerTableName = 'brokers';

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
            name: 'user_id',
            type: 'int',
            unsigned: true,
          },
          {
            name: 'broker_id',
            type: 'int',
            unsigned: true,
          },
          {
            name: 'created_at',
            type: 'timestamp',
            default: 'now()',
          },
        ],
        foreignKeys: [
          {
            columnNames: ['user_id'],
            referencedColumnNames: ['id'],
            referencedTableName: this.userTableName,
            onDelete: 'CASCADE',
          },
          {
            columnNames: ['broker_id'],
            referencedColumnNames: ['id'],
            referencedTableName: this.brokerTableName,
            onDelete: 'CASCADE',
          },
        ],
        uniques: [
          {
            name: 'UQ_user_broker',
            columnNames: ['user_id', 'broker_id'],
          },
        ],
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable(this.tableName);
  }
}
