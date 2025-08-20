import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
  TableIndex,
} from 'typeorm';

export class CreatePropertiesTable1755657289689 implements MigrationInterface {
  private readonly tableName = 'properties';
  private readonly tablePropertyType = 'property_type';
  private readonly tableProvinces = 'provinces';
  private readonly tableWards = 'wards';
  private readonly indexUniqueIdentifier = 'IDX_PROPERTIES_UNIQUE_IDENTIFIER';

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
            name: 'property_type',
            type: 'int',
            isNullable: false,
          },
          {
            name: 'unique_identifier',
            type: 'varchar',
            length: '128',
            isUnique: true,
          },
          {
            name: 'title',
            type: 'varchar',
            length: '256',
            isNullable: true,
          },
          {
            name: 'slug',
            type: 'varchar',
            isUnique: true,
          },
          {
            name: 'description',
            type: 'text',
            isNullable: true,
          },
          {
            name: 'area',
            type: 'double precision',
            isNullable: true,
          },
          {
            name: 'address',
            type: 'varchar',
            length: '256',
          },
          {
            name: 'province_code',
            type: 'varchar',
            length: '24',
            isNullable: true,
          },
          {
            name: 'ward_code',
            type: 'varchar',
            length: '24',
            isNullable: true,
          },
          {
            name: 'location',
            type: 'geography(Point,4326)',
            isNullable: true,
          },
          {
            name: 'direction',
            type: 'varchar',
            length: '64',
            isNullable: true,
          },
          {
            name: 'number_of_floors',
            type: 'smallint',
            default: 1,
          },
          {
            name: 'number_of_bedrooms',
            type: 'smallint',
            default: 1,
          },
          {
            name: 'number_of_bathrooms',
            type: 'smallint',
            default: 1,
          },
          {
            name: 'legal_status',
            type: 'varchar',
            length: '128',
          },
          {
            name: 'qr_link',
            type: 'varchar',
            length: '512',
            isNullable: true,
          },
          {
            name: 'status',
            type: 'varchar',
            length: '24',
            default: "'Pending'",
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
      this.tableName,
      new TableIndex({
        name: this.indexUniqueIdentifier,
        columnNames: ['unique_identifier'],
      }),
    );

    await queryRunner.createForeignKey(
      this.tableName,
      new TableForeignKey({
        columnNames: ['property_type'],
        referencedColumnNames: ['id'],
        referencedTableName: this.tablePropertyType,
        onDelete: 'CASCADE',
      }),
    );

    await queryRunner.createForeignKey(
      this.tableName,
      new TableForeignKey({
        columnNames: ['province_code'],
        referencedColumnNames: ['code'],
        referencedTableName: this.tableProvinces,
        onDelete: 'SET NULL',
      }),
    );

    await queryRunner.createForeignKey(
      this.tableName,
      new TableForeignKey({
        columnNames: ['ward_code'],
        referencedColumnNames: ['code'],
        referencedTableName: this.tableWards,
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE',
      }),
    );

    await queryRunner.query(
      `CREATE INDEX idx_properties_location ON ${this.tableName} USING GIST (location)`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const table = await queryRunner.getTable(this.tableName);
    if (!table) return;
    const fks = table.foreignKeys.filter(
      (fk) =>
        fk.columnNames.includes('property_type') ||
        fk.columnNames.includes('province_code') ||
        fk.columnNames.includes('ward_code'),
    );
    for (const fk of fks) {
      await queryRunner.dropForeignKey(this.tableName, fk);
    }

    await queryRunner.dropTable(this.tableName);
  }
}
