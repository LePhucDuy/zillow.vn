import { MigrationInterface, QueryRunner, Table, TableIndex } from 'typeorm';

export class CreateServiceFeesTable1761615050150 implements MigrationInterface {
  tableName = 'service_fees';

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
            name: 'service_name',
            type: 'varchar',
          },
          {
            name: 'service_code',
            type: 'varchar',
            isUnique: true,
          },
          {
            name: 'fee_amount',
            type: 'decimal',
            precision: 10,
            scale: 2,
            default: 0,
          },
          {
            name: 'fee_points',
            type: 'int',
            default: 0,
          },
          {
            name: 'referral_points',
            type: 'int',
            default: 0,
          },
          {
            name: 'is_active',
            type: 'boolean',
            default: true,
          },
          {
            name: 'description',
            type: 'text',
            isNullable: true,
          },
          {
            name: 'created_at',
            type: 'timestamp',
            default: 'now()',
          },
          {
            name: 'updated_at',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
            onUpdate: 'CURRENT_TIMESTAMP',
          },
        ],
      }),
    );

    await queryRunner.createIndex(
      this.tableName,
      new TableIndex({
        name: 'IDX_SERVICE_CODE',
        columnNames: ['service_code'],
      }),
    );

    // insert default records
    await queryRunner.query(`
      INSERT INTO ${this.tableName} (service_name, service_code, fee_amount, fee_points, referral_points, description)
      VALUES
        ('Register account', 'REGISTER_BONUS', 0, 5, 5, 'User create new account successfully.'),
        ('eKyc', 'EKYC_BONUS', 0, 10, 5, 'User completes eKYC verification.'),
        ('Deposit to wallet', 'DEPOSIT_WALLET', 0, 0, 10, 'User deposits money into their wallet.'),
        ('View market price', 'VIEW_MARKET_PRICE', 5000.00, 0, 0, 'User views market price.');
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable(this.tableName);
  }
}
