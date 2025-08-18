import { MigrationInterface, QueryRunner, Table, TableForeignKey } from 'typeorm';

export class CreateBrokersTable1755485287134 implements MigrationInterface {
  private readonly tableBrokers = 'brokers';
  private readonly tableUsers = 'users';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: this.tableBrokers,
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
            name: 'broker_type',
            type: 'varchar',
            length: '24',
          },
          {
            name: 'verification_status',
            type: 'varchar',
            length: '24',
            default: "'pending'",
          },
          {
            name: 'rating',
            type: 'double precision',
            default: 0.0,
          },
          {
            name: 'company_name',
            type: 'varchar',
            length: '512',
            isNullable: true,
          },
          {
            name: 'business_license_url',
            type: 'varchar',
            isNullable: true,
          },
          {
            name: 'ekyb_status',
            type: 'varchar',
            length: '24',
            isNullable: true,
          },
          {
            name: 'created_at',
            type: 'timestamptz',
            default: 'CURRENT_TIMESTAMP',
          },
          {
            name: 'updated_at',
            type: 'timestamptz',
            isNullable: true,
          },
        ],
      }),
    );

    await queryRunner.createForeignKey(
      this.tableBrokers,
      new TableForeignKey({
        columnNames: ['user_id'],
        referencedColumnNames: ['id'],
        referencedTableName: this.tableUsers,
        onDelete: 'CASCADE',
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const table = await queryRunner.getTable(this.tableBrokers);
    if (!table) throw new Error(`Table ${this.tableBrokers} not found`);

    const userFK = table.foreignKeys.find((fk) =>
      fk.columnNames.includes('user_id'),
    );
    if (userFK) {
      await queryRunner.dropForeignKey(this.tableBrokers, userFK);
    }

    await queryRunner.dropTable(this.tableBrokers);
  }
}
