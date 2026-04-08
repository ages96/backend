import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { getDatabaseConfig } from './infrastructure/database/database.config';
import { BookDatabaseEntity } from './infrastructure/database/entities/book.database.entity';
import { MemberDatabaseEntity } from './infrastructure/database/entities/member.database.entity';
import { BorrowRecordDatabaseEntity } from './infrastructure/database/entities/borrow-record.database.entity';
import { BookService } from './application/services/book.service';
import { MemberService } from './application/services/member.service';
import { BorrowService } from './application/services/borrow.service';
import { BookController } from './presentation/controllers/book.controller';
import { MemberController } from './presentation/controllers/member.controller';
import { BorrowController } from './presentation/controllers/borrow.controller';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => getDatabaseConfig(configService),
    }),
    TypeOrmModule.forFeature([BookDatabaseEntity, MemberDatabaseEntity, BorrowRecordDatabaseEntity]),
  ],
  controllers: [BookController, MemberController, BorrowController],
  providers: [BookService, MemberService, BorrowService],
})
export class AppModule {}
