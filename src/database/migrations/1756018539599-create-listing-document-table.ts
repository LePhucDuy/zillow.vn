import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
} from 'typeorm';

export class CreateListingDocumentTable1756018539599
  implements MigrationInterface
{
  private readonly tableName = 'listing_documents';
  private readonly tableListings = 'listings';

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
            name: 'file_name',
            type: 'varchar',
          },
          {
            name: 'file_type',
            type: 'varchar',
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
