import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
} from 'typeorm';

export class CreateBrokerCertificatesTable1755485309680
  implements MigrationInterface
{
  private readonly tableBrokerCerts = 'broker_certificates';
  private readonly tableBrokers = 'brokers';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: this.tableBrokerCerts,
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
            name: 'broker_id',
            type: 'int',
            unsigned: true,
          },
          {
            name: 'url',
            type: 'varchar',
          },
          {
            name: 'certificate_type',
            type: 'varchar',
            length: '24',
          },
          {
            name: 'created_at',
            type: 'timestamptz',
            default: 'CURRENT_TIMESTAMP',
          },
        ],
      }),
    );

    await queryRunner.createForeignKey(
      this.tableBrokerCerts,
      new TableForeignKey({
        columnNames: ['broker_id'],
        referencedColumnNames: ['id'],
        referencedTableName: this.tableBrokers,
        onDelete: 'CASCADE',
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const table = await queryRunner.getTable(this.tableBrokerCerts);
    if (!table) throw new Error(`Table ${this.tableBrokerCerts} not found`);

    const brokerFK = table.foreignKeys.find((fk) =>
      fk.columnNames.includes('broker_id'),
    );
    if (brokerFK) {
      await queryRunner.dropForeignKey(this.tableBrokerCerts, brokerFK);
    }

    await queryRunner.dropTable(this.tableBrokerCerts);
  }
}
