import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class CreateBrokerBioTable1761703030847 implements MigrationInterface {
  tableName = 'broker_profiles';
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
            name: 'banner',
            type: 'varchar',
            length: '255',
            isNullable: true,
          },
          {
            name: 'description',
            type: 'text',
            isNullable: true,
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
          {
            name: 'updated_at',
            type: 'timestamp',
            default: 'now()',
            onUpdate: 'now()',
          },
        ],
        foreignKeys: [
          {
            columnNames: ['broker_id'],
            referencedColumnNames: ['id'],
            referencedTableName: this.brokerTableName,
            onDelete: 'CASCADE',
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
