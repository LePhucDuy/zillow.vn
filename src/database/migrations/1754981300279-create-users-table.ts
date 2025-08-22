import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
  TableIndex,
} from 'typeorm';

export class CreateUsersTable1754981300279 implements MigrationInterface {
  private readonly tableUsers = 'users';
  private readonly tableProvinces = 'provinces';
  private readonly tableWards = 'wards';
  private readonly indexPhone = 'IDX_PHONE';
  private readonly indexEmail = 'IDX_MAIL';
  private readonly indexCCCD = 'IDX_CCCD';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'users',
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
            name: 'full_name',
            type: 'varchar',
            length: '128',
          },
          {
            name: 'gender',
            type: 'varchar',
            length: '24',
            isNullable: true,
          },
          {
            name: 'date_of_birth',
            type: 'date',
            isNullable: true,
          },
          {
            name: 'phone',
            type: 'varchar',
            length: '24',
            isUnique: true,
          },
          {
            name: 'email',
            type: 'varchar',
            length: '256',
            isUnique: true,
            isNullable: true,
          },
          {
            name: 'address',
            type: 'varchar',
            isNullable: true,
          },
          {
            name: 'cccd',
            type: 'varchar',
            length: '24',
            isNullable: true,
            isUnique: true,
          },
          {
            name: 'cccd_issue_date',
            type: 'date',
            isNullable: true,
          },
          {
            name: 'cccd_issue_place',
            type: 'varchar',
            length: '256',
            isNullable: true,
          },
          {
            name: 'ekyc_status',
            type: 'varchar',
            length: '24',
            default: "'pending'",
          },
          {
            name: 'vneid',
            type: 'varchar',
            length: '24',
            isNullable: true,
          },
          {
            name: 'password',
            type: 'varchar',
          },
          {
            name: 'broker_status',
            type: 'varchar',
            length: '24',
            default: "'not_registered'",
          },
          {
            name: 'province_code',
            type: 'varchar',
            length: '12',
            isNullable: true,
          },
          {
            name: 'ward_code',
            type: 'varchar',
            length: '12',
            isNullable: true,
          },
          {
            name: 'role',
            type: 'varchar',
            length: '24',
            default: "'user'",
          },
          {
            name: 'avatar',
            type: 'varchar',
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
    await queryRunner.createIndex(
      this.tableUsers,
      new TableIndex({
        name: this.indexPhone,
        columnNames: ['phone'],
      }),
    );

    await queryRunner.createIndex(
      this.tableUsers,
      new TableIndex({
        name: this.indexEmail,
        columnNames: ['email'],
      }),
    );

    await queryRunner.createIndex(
      this.tableUsers,
      new TableIndex({
        name: this.indexCCCD,
        columnNames: ['cccd'],
      }),
    );

    await queryRunner.createForeignKey(
      this.tableUsers,
      new TableForeignKey({
        columnNames: ['province_code'],
        referencedColumnNames: ['code'],
        referencedTableName: this.tableProvinces,
        onDelete: 'SET NULL',
      }),
    );

    await queryRunner.createForeignKey(
      this.tableUsers,
      new TableForeignKey({
        columnNames: ['ward_code'],
        referencedColumnNames: ['code'],
        referencedTableName: this.tableWards,
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE',
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const table = await queryRunner.getTable(this.tableUsers);
    if (!table) {
      throw new Error(`Table ${this.tableUsers} not found`);
    }
    const provinceFK = table.foreignKeys.find((fk) =>
      fk.columnNames.includes('province_code'),
    );
    if (provinceFK) {
      await queryRunner.dropForeignKey(this.tableUsers, provinceFK);
    }
    const wardFK = table.foreignKeys.find((fk) =>
      fk.columnNames.includes('ward_code'),
    );
    if (wardFK) {
      await queryRunner.dropForeignKey(this.tableUsers, wardFK);
    }
    await queryRunner.dropIndex(this.tableUsers, this.indexEmail);
    await queryRunner.dropIndex(this.tableUsers, this.indexPhone);
    await queryRunner.dropIndex(this.tableUsers, this.indexCCCD);
    await queryRunner.dropTable(this.tableUsers);
  }
}
