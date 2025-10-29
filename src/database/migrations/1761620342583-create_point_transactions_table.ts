import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class CreatePointTransactionsTable1761620342583
  implements MigrationInterface
{
  tableName = 'point_transactions';
  pointWalletTableName = 'point_wallets';
  serviceFeesTableName = 'service_fees';
  userTableName = 'users';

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
            name: 'point_wallet_id',
            type: 'int',
            unsigned: true,
          },
          {
            name: 'source_user_id',
            type: 'int',
            unsigned: true,
            isNullable: true,
          },
          {
            name: 'service_fee_id',
            type: 'int',
            unsigned: true,
            isNullable: true,
          },
          {
            name: 'points_changed',
            type: 'int',
          },
          {
            name: 'type',
            type: 'varchar',
          },
          {
            name: 'created_at',
            type: 'timestamptz',
            default: 'CURRENT_TIMESTAMP',
          },
        ],
        foreignKeys: [
          {
            columnNames: ['point_wallet_id'],
            referencedColumnNames: ['id'],
            referencedTableName: this.pointWalletTableName,
            onDelete: 'CASCADE',
          },
          {
            columnNames: ['service_fee_id'],
            referencedColumnNames: ['id'],
            referencedTableName: this.serviceFeesTableName,
            onDelete: 'SET NULL',
          },
          {
            columnNames: ['source_user_id'],
            referencedColumnNames: ['id'],
            referencedTableName: this.userTableName,
            onDelete: 'SET NULL',
          },
        ],
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const table = await queryRunner.getTable(this.tableName);
    if (table) {
      for (const foreignKey of table.foreignKeys) {
        await queryRunner.dropForeignKey(this.tableName, foreignKey);
      }
    }
    await queryRunner.dropTable(this.tableName);
  }
}
