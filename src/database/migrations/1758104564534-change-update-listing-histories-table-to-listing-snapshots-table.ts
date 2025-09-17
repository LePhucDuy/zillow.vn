import { MigrationInterface, QueryRunner, TableColumn } from 'typeorm';

export class ChangeUpdateListingHistoriesTableToListingSnapshotsTable1758104564534
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.renameTable(
      'update_listing_histories',
      'listing_snapshots',
    );

    await queryRunner.renameColumn(
      'listing_snapshots',
      'updated_by',
      'created_by',
    );

    await queryRunner.renameColumn(
      'listing_snapshots',
      'updated_data',
      'raw_data',
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.renameTable(
      'listing_snapshots',
      'update_listing_histories',
    );
    await queryRunner.renameColumn(
      'update_listing_histories',
      'created_by',
      'updated_by',
    );
    await queryRunner.renameColumn(
      'update_listing_histories',
      'raw_data',
      'updated_data',
    );
  }
}
