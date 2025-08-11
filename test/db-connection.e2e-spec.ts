// test/db-connection.test.ts
import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';
import typeormConfig from '../src/config/typeorm.config';

// Load biến môi trường từ file .env
dotenv.config();

describe('Database Connection', () => {
  let dataSource: DataSource;

  beforeAll(async () => {
    // Khởi tạo datasource từ config
    dataSource = new DataSource(typeormConfig() as any);
    await dataSource.initialize();
  });

  afterAll(async () => {
    if (dataSource && dataSource.isInitialized) {
      await dataSource.destroy();
    }
  });

  it('should connect to the database successfully', async () => {
    expect(dataSource.isInitialized).toBe(true);
  });
});
