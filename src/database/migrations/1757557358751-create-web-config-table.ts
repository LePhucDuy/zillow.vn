import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class CreateWebConfigTable1757557358751 implements MigrationInterface {
  private readonly tableName = 'web_config';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: this.tableName,
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
            unsigned: true,
          },
          {
            name: 'contact_info',
            type: 'json',
            isNullable: true,
          },
          {
            name: 'store',
            type: 'json',
            isNullable: true,
          },
          {
            name: 'social',
            type: 'json',
            isNullable: true,
          },
        ],
      }),
    );

    await queryRunner.query(`
      INSERT INTO web_config (id, contact_info, store, social) VALUES
      (1,
        '{
          "phone": "088 888 2468",
          "email": "info@zilow.vn",
          "company": {
            "name": "Công Ty Trách Nhiệm Hữu Hạn Dữ Liệu Khoa Học VDT",
            "tax_code": "0317765230",
            "issue_date": "2023-04-03",
            "issue_place": "Sở Kế Hoạch và Đầu Tư TP.HCM",
            "address": "241 Chu Văn An, Phường 12, Bình Thạnh, TP. Hồ Chí Minh",
            "website": "https://zilow.vn"
          }
        }',
        '{
          "app_store": "",
          "ch_play": ""
        }',
        '{
          "facebook": "",
          "youtube": "",
          "tiktok": ""
        }'
      );
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable(this.tableName);
  }
}
