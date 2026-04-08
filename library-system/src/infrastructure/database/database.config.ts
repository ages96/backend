import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { BookDatabaseEntity } from '../database/entities/book.database.entity';
import { MemberDatabaseEntity } from '../database/entities/member.database.entity';
import { BorrowRecordDatabaseEntity } from '../database/entities/borrow-record.database.entity';

export const getDatabaseConfig = (configService: ConfigService): TypeOrmModuleOptions => ({
  type: 'mysql',
  host: configService.get<string>('DB_HOST', 'localhost'),
  port: configService.get<number>('DB_PORT', 3306),
  username: configService.get<string>('DB_USER', 'root'),
  password: configService.get<string>('DB_PASSWORD', 'password'),
  database: configService.get<string>('DB_NAME', 'library_system'),
  entities: [BookDatabaseEntity, MemberDatabaseEntity, BorrowRecordDatabaseEntity],
  synchronize: true,
  logging: false,
});

// Fallback config for direct use
export const databaseConfig: TypeOrmModuleOptions = {
  type: 'mysql',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306'),
  username: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'password',
  database: process.env.DB_NAME || 'library_system',
  entities: [BookDatabaseEntity, MemberDatabaseEntity, BorrowRecordDatabaseEntity],
  synchronize: true,
  logging: false,
};
