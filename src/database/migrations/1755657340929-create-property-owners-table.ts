import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
  TableIndex,
} from 'typeorm';

export class CreatePropertyOwnersTable1755657340929
  implements MigrationInterface
{
  private readonly tableName = 'property_owners';
  private readonly tableProperties = 'properties';
  private readonly tableUsers = 'users';
  private readonly indexCCCD = 'IDX_PROPERTY_OWNERS_CCCD';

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
            name: 'property_id',
            type: 'int',
            isNullable: false,
          },
          {
            name: 'user_id',
            type: 'int',
            isNullable: true,
          },
          {
            name: 'ownership_start_date',
            type: 'date',
          },
          {
            name: 'ownership_end_date',
            type: 'date',
            isNullable: true,
          },
          {
            name: 'cccd',
            type: 'varchar',
            length: '24',
            isNullable: true,
          },
          {
            name: 'full_name',
            type: 'varchar',
            length: '128',
            isNullable: true,
          },
          {
            name: 'created_at',
            type: 'timestamptz',
            default: 'CURRENT_TIMESTAMP',
          },
        ],
      }),
    );

    await queryRunner.createIndex(
      this.tableName,
      new TableIndex({
        name: this.indexCCCD,
        columnNames: ['cccd'],
      }),
    );

    await queryRunner.createForeignKey(
      this.tableName,
      new TableForeignKey({
        columnNames: ['property_id'],
        referencedColumnNames: ['id'],
        referencedTableName: this.tableProperties,
        onDelete: 'CASCADE',
      }),
    );

    await queryRunner.createForeignKey(
      this.tableName,
      new TableForeignKey({
        columnNames: ['user_id'],
        referencedColumnNames: ['id'],
        referencedTableName: this.tableUsers,
        onDelete: 'SET NULL',
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const table = await queryRunner.getTable(this.tableName);
    if (!table) return;
    await queryRunner.query(`DROP INDEX "public"."idx_properties_location"`);
    const fks = table.foreignKeys.filter(
      (fk) =>
        fk.columnNames.includes('property_id') ||
        fk.columnNames.includes('user_id'),
    );
    for (const fk of fks) {
      await queryRunner.dropForeignKey(this.tableName, fk);
    }

    await queryRunner.dropIndex(this.tableName, this.indexCCCD);
    await queryRunner.dropTable(this.tableName);
  }
}
