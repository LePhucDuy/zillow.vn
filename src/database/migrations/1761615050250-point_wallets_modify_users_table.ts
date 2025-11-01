import { generateReferralCode } from '@/core/utils/string.util';
import {
  MigrationInterface,
  QueryRunner,
  TableColumn,
  TableForeignKey,
  TableIndex,
} from 'typeorm';

export class PointWalletsModifyUsersTable1761615050250
  implements MigrationInterface
{
  tableName = 'users';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.addColumns(this.tableName, [
      new TableColumn({
        name: 'referral_code',
        type: 'varchar',
        isNullable: true,
      }),
      new TableColumn({
        name: 'referred_by_user_id',
        type: 'int',
        isNullable: true,
      }),
    ]);

    await queryRunner.createForeignKey(
      this.tableName,
      new TableForeignKey({
        columnNames: ['referred_by_user_id'],
        referencedColumnNames: ['id'],
        referencedTableName: this.tableName,
        onDelete: 'SET NULL',
      }),
    );

    await queryRunner.createIndex(
      this.tableName,
      new TableIndex({
        name: 'IDX_USERS_REFERRAL_CODE',
        columnNames: ['referral_code'],
      }),
    );

    // generate referral codes for existing users
    const users = await queryRunner.query(`SELECT id FROM ${this.tableName}`);
    const referralCodes: Array<string> = [];
    for (const user of users) {
      let referralCode = generateReferralCode();

      while (referralCodes.includes(referralCode)) {
        referralCode = generateReferralCode();
      }

      await queryRunner.query(
        `UPDATE ${this.tableName} SET referral_code = $1 WHERE id = $2`,
        [referralCode, user.id],
      );
      referralCodes.push(referralCode);
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const table = await queryRunner.getTable(this.tableName);
    const foreignKey = table!.foreignKeys.find(
      (fk) => fk.columnNames.indexOf('referred_by_user_id') !== -1,
    );
    if (foreignKey) {
      await queryRunner.dropForeignKey(this.tableName, foreignKey);
    }
    await queryRunner.dropColumn(this.tableName, 'referral_code');
    await queryRunner.dropColumn(this.tableName, 'referred_by_user_id');
  }
}
