import { SqlReader } from 'node-sql-reader';
import path from 'path';
import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateGeographicDataTables1754891034769
  implements MigrationInterface
{
  private readonly provincesTable = 'provinces';
  private readonly wardsTable = 'wards';

  public async up(queryRunner: QueryRunner): Promise<void> {
    const queries = SqlReader.readSqlFile(
      path.join(__dirname, '../sql/CreateTables_vn_units_new.sql'),
    );
    for (const query of queries) {
      await queryRunner.query(query);
    }

    const insertQueries = SqlReader.readSqlFile(
      path.join(__dirname, '../sql/ImportData_vn_units_new.sql'),
    );

    for (const insertQuery of insertQueries) {
      await queryRunner.query(insertQuery);
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable(this.wardsTable, true);
    await queryRunner.dropTable(this.provincesTable, true);
    await queryRunner.dropTable('administrative_regions');
    await queryRunner.dropTable('administrative_units');
  }
}
