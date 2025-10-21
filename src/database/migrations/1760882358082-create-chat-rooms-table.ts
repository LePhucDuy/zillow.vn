import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class CreateChatRoomsTableWithMembers1760882358082
  implements MigrationInterface
{
  private readonly tableName = 'chat_rooms';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`);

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
            name: 'members',
            type: 'jsonb',
            isNullable: false,
          },
          {
            name: 'created_at',
            type: 'timestamptz',
            default: 'CURRENT_TIMESTAMP',
          },
          {
            name: 'updated_at',
            type: 'timestamptz',
            default: 'CURRENT_TIMESTAMP',
            onUpdate: 'CURRENT_TIMESTAMP',
          },
        ],
      }),
    );

    // ✅ Có thể thêm chỉ mục để tìm nhanh theo userId trong JSON
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS chat_rooms_members_userid_idx ON ${this.tableName} USING GIN (members jsonb_path_ops);`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX IF EXISTS chat_rooms_members_userid_idx;`,
    );
    await queryRunner.dropTable(this.tableName);
  }
}
