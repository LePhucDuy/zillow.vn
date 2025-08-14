import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class CreatePropertyTypeTable1754905884186
  implements MigrationInterface
{
  private readonly tableName = 'property_type';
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
      INSERT INTO property_type (id, name, slug, type) VALUES
        -- Bất Động Sản Mua Bán
        (1, 'Mua bán Căn Hộ Chung Cư', 'mua-ban-can-ho-chung-cu', 'FOR_SALE'),
        (2, 'Mua bán Nhà Trong Ngõ', 'mua-ban-nha-trong-ngo', 'FOR_SALE'),
        (3, 'Mua bán Nhà Mặt Phố', 'mua-ban-nha-mat-pho', 'FOR_SALE'),
        (4, 'Mua bán Biệt Thự, Liền Kề, Phân Lô', 'mua-ban-biet-thu-lien-ke-phan-lo', 'FOR_SALE'),
        (5, 'Mua bán Đất Nền, Dự Án', 'mua-ban-dat-nen-du-an', 'FOR_SALE'),
        (6, 'Mua bán Kho Bãi, Nhà Xưởng', 'mua-ban-kho-bai-nha-xuong', 'FOR_SALE'),
        (7, 'Mua bán Bất Động Sản Khác', 'mua-ban-bat-dong-san-khac', 'FOR_SALE'),

        -- Bất Động Sản Cho Thuê
        (8, 'Cho thuê Căn Hộ Chung Cư', 'cho-thue-can-ho-chung-cu', 'FOR_RENT'),
        (9, 'Cho thuê Nhà Riêng', 'cho-thue-nha-rieng', 'FOR_RENT'),
        (10, 'Cho thuê Nhà Biệt Thự, Liền Kề', 'cho-thue-nha-biet-thu-lien-ke', 'FOR_RENT'),
        (11, 'Cho thuê Nhà Mặt Phố', 'cho-thue-nha-mat-pho', 'FOR_RENT'),
        (12, 'Cho thuê Shophouse, Nhà Phố Thương Mại', 'cho-thue-shophouse-nha-pho-thuong-mai', 'FOR_RENT'),
        (13, 'Cho thuê Nhà Trọ, Phòng Trọ', 'cho-thue-nha-tro-phong-tro', 'FOR_RENT'),
        (14, 'Cho thuê Văn Phòng', 'cho-thue-van-phong', 'FOR_RENT'),
        (15, 'Cho thuê Sang Nhượng Cửa Hàng, Ki Ốt', 'cho-thue-sang-nhuong-cua-hang-ki-ot', 'FOR_RENT'),
        (16, 'Cho thuê Kho, Nhà Xưởng, Đất', 'cho-thue-kho-nha-xuong-dat', 'FOR_RENT'),
        (17, 'Cho thuê Loại Bất Động Sản Khác', 'cho-thue-loai-bat-dong-san-khac', 'FOR_RENT');
    `);

    await queryRunner.query(`
      ALTER SEQUENCE property_type_id_seq RESTART WITH 18;
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable(this.tableName);
  }
}
