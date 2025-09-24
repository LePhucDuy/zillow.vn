import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableColumn,
  TableForeignKey,
} from 'typeorm';

export class CreatePropertyOwnerPropertiesTableAndMoveDates1758678015091
  implements MigrationInterface
{
  private readonly propertyOwners = 'property_owners';
  private readonly properties = 'properties';
  private readonly joinTable = 'property_owner_properties';

  public async up(queryRunner: QueryRunner): Promise<void> {
    const table = await queryRunner.getTable(this.propertyOwners);
    if (table) {
      const foreignKey = table.foreignKeys.find((fk) =>
        fk.columnNames.includes('property_id'),
      );
      if (foreignKey) {
        await queryRunner.dropForeignKey(this.propertyOwners, foreignKey);
      }

      if (table.findColumnByName('property_id')) {
        await queryRunner.dropColumn(this.propertyOwners, 'property_id');
      }

      if (table.findColumnByName('ownership_start_date')) {
        await queryRunner.dropColumn(
          this.propertyOwners,
          'ownership_start_date',
        );
      }
      if (table.findColumnByName('ownership_end_date')) {
        await queryRunner.dropColumn(this.propertyOwners, 'ownership_end_date');
      }
    }

    await queryRunner.createTable(
      new Table({
        name: this.joinTable,
        columns: [
          {
            name: 'property_owner_id',
            type: 'int',
            isNullable: false,
          },
          {
            name: 'property_id',
            type: 'int',
            isNullable: false,
          },
          {
            name: 'ownership_start_date',
            type: 'timestamp',
            isNullable: true,
          },
          {
            name: 'ownership_end_date',
            type: 'timestamp',
            isNullable: true,
          },
        ],
        uniques: [
          {
            name: 'UQ_PROPERTY_OWNER_PROPERTY',
            columnNames: ['property_owner_id', 'property_id'],
          },
        ],
      }),
    );

    await queryRunner.createForeignKey(
      this.joinTable,
      new TableForeignKey({
        columnNames: ['property_owner_id'],
        referencedTableName: this.propertyOwners,
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    );

    await queryRunner.createForeignKey(
      this.joinTable,
      new TableForeignKey({
        columnNames: ['property_id'],
        referencedTableName: this.properties,
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const joinTable = await queryRunner.getTable(this.joinTable);
    if (joinTable) {
      for (const fk of joinTable.foreignKeys) {
        await queryRunner.dropForeignKey(this.joinTable, fk);
      }
      await queryRunner.dropTable(this.joinTable);
    }

    await queryRunner.addColumns(this.propertyOwners, [
      new TableColumn({
        name: 'ownership_start_date',
        type: 'timestamp',
        isNullable: true,
      }),
      new TableColumn({
        name: 'ownership_end_date',
        type: 'timestamp',
        isNullable: true,
      }),
    ]);

    await queryRunner.addColumn(
      this.propertyOwners,
      new TableColumn({
        name: 'property_id',
        type: 'int',
        isNullable: true,
      }),
    );

    await queryRunner.createForeignKey(
      this.propertyOwners,
      new TableForeignKey({
        columnNames: ['property_id'],
        referencedTableName: this.properties,
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    );
  }
}
