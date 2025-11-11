import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
} from 'typeorm';

export class CreateForgotPasswordOtpTable1762750297060
  implements MigrationInterface
{
  tableName = 'forgot_password_otp';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: this.tableName,
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            unsigned: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          {
            name: 'user_id',
            type: 'int',
            isNullable: false,
            unsigned: true,
            isUnique: true,
          },
          {
            name: 'otp_code',
            type: 'varchar',
            length: '10',
          },
          {
            name: 'expires_at',
            type: 'timestamp',
          },
        ],
      }),
    );

    await queryRunner.createForeignKey(
      this.tableName,
      new TableForeignKey({
        columnNames: ['user_id'],
        referencedColumnNames: ['id'],
        referencedTableName: 'users',
        onDelete: 'CASCADE',
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const table = await queryRunner.getTable(this.tableName);
    const provinceFK = table?.foreignKeys.find((fk) =>
      fk.columnNames.includes('user_id'),
    );
    if (provinceFK) {
      await queryRunner.dropForeignKey(this.tableName, provinceFK);
    }

    await queryRunner.dropTable(this.tableName);
  }
}
