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
        ],
      }),
    );
    await queryRunner.query(`
            INSERT INTO property_type (id, name, slug) VALUES
                (1, 'Căn Hộ Chung Cư', 'can-ho-chung-cu'),
                (2, 'Nhà Trong Ngõ', 'nha-trong-ngo'),
                (3, 'Nhà Mặt Phố', 'nha-mat-pho'),
                (4, 'Biệt Thự, Liền Kề, Phân Lô', 'biet-thu-lien-ke-phan-lo'),
                (5, 'Đất Nền, Dự Án', 'dat-nen-du-an'),
                (6, 'Kho Bãi, Nhà Xưởng', 'kho-bai-nha-xuong'),
                (7, 'Bất Động Sản Khác', 'bat-dong-san-khac'),
                (8, 'Nhà Riêng', 'nha-rieng'),
                (9, 'Nhà Biệt Thự, Liền Kề', 'nha-biet-thu-lien-ke'),
                (10, 'Shophouse, Nhà Phố Thương Mại', 'shophouse-nha-pho-thuong-mai'),
                (11, 'Nhà Trọ, Phòng Trọ', 'nha-tro-phong-tro'),
                (12, 'Văn Phòng', 'van-phong'),
                (13, 'Sang Nhượng Cửa Hàng, Ki Ốt', 'sang-nhuong-cua-hang-ki-ot'),
                (14, 'Kho, Nhà Xưởng, Đất', 'kho-nha-xuong-dat'),
                (15, 'Loại Bất Động Sản Khác', 'loai-bat-dong-san-khac');
        `);

    await queryRunner.query(`
      ALTER SEQUENCE property_type_id_seq RESTART WITH 16;
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable(this.tableName);
  }
}
