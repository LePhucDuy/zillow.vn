import { MigrationInterface, QueryRunner, TableColumn } from 'typeorm';

export class AddStatusAndRejectedReasonListingSnapshotTable1758248313483
  implements MigrationInterface
{
  private readonly listingSnapshotTable = 'listing_snapshots';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.addColumns(this.listingSnapshotTable, [
      new TableColumn({
        name: 'status',
        type: 'varchar',
        isNullable: true,
      }),
      new TableColumn({
        name: 'rejected_reason',
        type: 'varchar',
        isNullable: true,
      }),
    ]);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropColumn(this.listingSnapshotTable, 'rejected_reason');
    await queryRunner.dropColumn(this.listingSnapshotTable, 'status');
  }
}
