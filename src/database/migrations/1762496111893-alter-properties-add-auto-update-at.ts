import { MigrationInterface, QueryRunner } from 'typeorm';

export class AlterPropertiesAddAutoUpdateAt1762496111893
  implements MigrationInterface
{
  private readonly tableName = 'properties';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "${this.tableName}"
      ALTER COLUMN "updated_at" DROP DEFAULT;
    `);

    await queryRunner.query(`
      ALTER TABLE "${this.tableName}"
      ALTER COLUMN "updated_at"
      SET DEFAULT CURRENT_TIMESTAMP;
    `);

    await queryRunner.query(`
      CREATE OR REPLACE FUNCTION update_updated_at_column()
      RETURNS TRIGGER AS $$
      BEGIN
        NEW.updated_at = NOW();
        RETURN NEW;
      END;
      $$ language 'plpgsql';

      DROP TRIGGER IF EXISTS set_updated_at ON "${this.tableName}";
      CREATE TRIGGER set_updated_at
      BEFORE UPDATE ON "${this.tableName}"
      FOR EACH ROW
      EXECUTE FUNCTION update_updated_at_column();
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP TRIGGER IF EXISTS set_updated_at ON "${this.tableName}";
      DROP FUNCTION IF EXISTS update_updated_at_column();
    `);

    await queryRunner.query(`
      ALTER TABLE "${this.tableName}"
      ALTER COLUMN "updated_at" DROP DEFAULT;
    `);
  }
}
