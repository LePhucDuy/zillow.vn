import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
} from 'typeorm';

export class CreateUpdateListingsHistoriesTable1755828675043
  implements MigrationInterface
{
  private readonly tableName = 'update_listing_histories';
  private readonly tableListings = 'listings';
  private readonly tableUsers = 'users';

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
            name: 'listing_id',
            type: 'int',
            unsigned: true,
          },
          {
            name: 'updated_by',
            type: 'int',
            unsigned: true,
          },
          {
            name: 'updated_data',
            type: 'json',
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
      this.tableName,
      new TableForeignKey({
        columnNames: ['listing_id'],
        referencedColumnNames: ['id'],
        referencedTableName: this.tableListings,
        onDelete: 'CASCADE',
      }),
    );

    await queryRunner.createForeignKey(
      this.tableName,
      new TableForeignKey({
        columnNames: ['updated_by'],
        referencedColumnNames: ['id'],
        referencedTableName: this.tableUsers,
        onDelete: 'CASCADE',
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const table = await queryRunner.getTable(this.tableName);
    if (!table) return;

    for (const fk of table.foreignKeys) {
      await queryRunner.dropForeignKey(this.tableName, fk);
    }

    await queryRunner.dropTable(this.tableName);
  }
}
