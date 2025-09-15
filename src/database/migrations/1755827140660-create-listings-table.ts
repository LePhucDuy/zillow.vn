import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
} from 'typeorm';

export class CreateListingsTable1755827140660 implements MigrationInterface {
  private readonly tableName = 'listings';
  private readonly tableProperties = 'properties';
  private readonly tableUsers = 'users';
  private readonly tableListingCategories = 'listing_categories';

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
            unsigned: true,
            isNullable: true,
          },
          {
            name: 'property_data',
            type: 'jsonb',
            isNullable: true,
          },
          {
            name: 'user_id',
            type: 'int',
            unsigned: true,
            isNullable: true,
          },
          {
            name: 'lister_type',
            type: 'varchar',
            length: '24',
            comment: 'broker, owner',
          },
          {
            name: 'listing_category_id',
            type: 'int',
            isNullable: true,
          },
          {
            name: 'price',
            type: 'decimal',
          },
          {
            name: 'price_unit',
            type: 'varchar',
            isNullable: true,
            comment: '(m2, month, …)',
          },
          {
            name: 'description',
            type: 'text',
            isNullable: true,
          },
          {
            name: 'tags',
            type: 'varchar',
            isArray: true,
            isNullable: true,
          },
          {
            name: 'listing_type',
            type: 'varchar',
            length: '24',
          },
          {
            name: 'is_first_listing',
            type: 'boolean',
            default: false,
          },
          {
            name: 'is_featured',
            type: 'boolean',
            default: false,
          },
          {
            name: 'status',
            type: 'varchar',
            length: '24',
            default: `'pending'`,
          },
          {
            name: 'rejected_reason',
            type: 'varchar',
            isNullable: true,
          },
          {
            name: 'expire_at',
            type: 'date',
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
        onDelete: 'CASCADE',
      }),
    );

    await queryRunner.createForeignKey(
      this.tableName,
      new TableForeignKey({
        columnNames: ['listing_category_id'],
        referencedColumnNames: ['id'],
        referencedTableName: this.tableListingCategories,
        onDelete: 'SET NULL',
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
