import { MigrationInterface, QueryRunner, TableColumn } from 'typeorm';

export class AddIsFeaturedPictureListingInMediaTable1760945535359
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.addColumn(
      'listing_media',
      new TableColumn({
        name: 'is_featured',
        type: 'boolean',
        default: false,
        isNullable: false,
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropColumn('listing_media', 'is_featured');
  }
}
