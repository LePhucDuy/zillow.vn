import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
} from 'typeorm';

export class CreateSupportTicketsTable1759223589774
  implements MigrationInterface
{
  private readonly tableSupportTickets = 'support_tickets';
  private readonly tableUsers = 'users';
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: this.tableSupportTickets,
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
            name: 'name',
            type: 'varchar',
            length: '512',
            isNullable: true,
          },
          {
            name: 'phone',
            type: 'varchar',
            length: '24',
            isNullable: true,
          },
          {
            name: 'email',
            type: 'varchar',
            length: '256',
            isNullable: false,
          },
          {
            name: 'message',
            type: 'text',
            isNullable: true,
          },
          {
            name: 'status',
            type: 'varchar(24)',
            default: "'new'",
          },
          {
            name: 'responsed_by',
            type: 'int',
            unsigned: true,
            isNullable: true,
          },
          {
            name: 'responsed_at',
            type: 'timestamptz',
            isNullable: true,
          },
          {
            name: 'responsed_message',
            type: 'varchar',
            isNullable: true,
          },
          {
            name: 'created_at',
            type: 'timestamptz',
            default: 'CURRENT_TIMESTAMP',
          },
          {
            name: 'updated_at',
            type: 'timestamptz',
            isNullable: true,
          },
        ],
      }),
    );
    await queryRunner.createForeignKey(
      this.tableSupportTickets,
      new TableForeignKey({
        columnNames: ['responsed_by'],
        referencedColumnNames: ['id'],
        referencedTableName: this.tableUsers,
        onDelete: 'CASCADE',
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const table = await queryRunner.getTable(this.tableSupportTickets);
    if (!table) throw new Error(`Table ${this.tableSupportTickets} not found`);

    const userFK = table.foreignKeys.find(
      (fk) => fk.columnNames.indexOf('responsed_by') !== -1,
    );
    if (userFK) {
      await queryRunner.dropForeignKey(this.tableSupportTickets, userFK);
    }

    await queryRunner.dropTable(this.tableSupportTickets);
  }
}
