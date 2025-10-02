import { MigrationInterface, QueryRunner } from 'typeorm';

export class RemoveFavoritesUniqueConstraint1759373445660
  implements MigrationInterface
{
  private readonly tableName = 'favorites';
  private readonly uniqueName = 'UQ_FAVORITES_USER_PROPERTY';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "${this.tableName}" DROP CONSTRAINT "${this.uniqueName}"`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "${this.tableName}" ADD CONSTRAINT "${this.uniqueName}" UNIQUE ("user_id", "property_id")`,
    );
  }
}
