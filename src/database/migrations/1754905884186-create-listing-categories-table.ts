import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class CreateListingCategoriesTable1754905884186
  implements MigrationInterface
{
  private readonly tableName = 'listing_categories';
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: this.tableName,
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            unsigned: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          {
            name: 'name',
            type: 'varchar',
            length: '128',
          },
          {
            name: 'slug',
            type: 'varchar',
            length: '128',
            isUnique: true,
          },
          {
            name: 'description',
            type: 'varchar',
            isNullable: true,
          },
          {
            name: 'type',
            type: 'varchar',
            length: '24',
          },
        ],
      }),
    );
    await queryRunner.query(`
      INSERT INTO listing_categories (id, name, slug, type) VALUES
          -- Bất Động Sản Mua Bán
          (1, 'Mua bán Căn Hộ Chung Cư', 'mua-ban-can-ho-chung-cu', 'for_sale'),
          (2, 'Mua bán Nhà Trong Ngõ', 'mua-ban-nha-trong-ngo', 'for_sale'),
          (3, 'Mua bán Nhà Mặt Phố', 'mua-ban-nha-mat-pho', 'for_sale'),
          (4, 'Mua bán Biệt Thự, Liền Kề, Phân Lô', 'mua-ban-biet-thu-lien-ke-phan-lo', 'for_sale'),
          (5, 'Mua bán Đất Nền, Dự Án', 'mua-ban-dat-nen-du-an', 'for_sale'),
          (6, 'Mua bán Kho Bãi, Nhà Xưởng', 'mua-ban-kho-bai-nha-xuong', 'for_sale'),
          (7, 'Mua bán Bất Động Sản Khác', 'mua-ban-bat-dong-san-khac', 'for_sale'),
          -- Bất Động Sản Cho Thuê
          (8, 'Cho thuê Căn Hộ Chung Cư', 'cho-thue-can-ho-chung-cu', 'for_rent'),
          (9, 'Cho thuê Nhà Riêng', 'cho-thue-nha-rieng', 'for_rent'),
          (10, 'Cho thuê Nhà Biệt Thự, Liền Kề', 'cho-thue-nha-biet-thu-lien-ke', 'for_rent'),
          (11, 'Cho thuê Nhà Mặt Phố', 'cho-thue-nha-mat-pho', 'for_rent'),
          (12, 'Cho thuê Shophouse, Nhà Phố Thương Mại', 'cho-thue-shophouse-nha-pho-thuong-mai', 'for_rent'),
          (13, 'Cho thuê Nhà Trọ, Phòng Trọ', 'cho-thue-nha-tro-phong-tro', 'for_rent'),
          (14, 'Cho thuê Văn Phòng', 'cho-thue-van-phong', 'for_rent'),
          (15, 'Cho thuê Sang Nhượng Cửa Hàng, Ki Ốt', 'cho-thue-sang-nhuong-cua-hang-ki-ot', 'for_rent'),
          (16, 'Cho thuê Kho, Nhà Xưởng, Đất', 'cho-thue-kho-nha-xuong-dat', 'for_rent'),
          (17, 'Cho thuê Loại Bất Động Sản Khác', 'cho-thue-loai-bat-dong-san-khac', 'for_rent');
      `);

    await queryRunner.query(`
      ALTER SEQUENCE listing_categories_id_seq RESTART WITH 18;
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable(this.tableName);
  }
}
