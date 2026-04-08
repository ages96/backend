import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BorrowRecordDatabaseEntity } from '../../infrastructure/database/entities/borrow-record.database.entity';
import { BorrowRecordEntity, BorrowStatus } from '../../domain/entities/borrow-record.entity';
import { BookService } from './book.service';
import { MemberService } from './member.service';

@Injectable()
export class BorrowService {
  constructor(
    @InjectRepository(BorrowRecordDatabaseEntity)
    private borrowRepository: Repository<BorrowRecordDatabaseEntity>,
    private bookService: BookService,
    private memberService: MemberService,
  ) {}

  async borrowBook(memberId: string, bookId: string): Promise<BorrowRecordEntity> {
    // Verify member exists and can borrow
    const member = await this.memberService.getMemberById(memberId);
    if (!member.canBorrow()) {
      if (member.isUnderPenalty()) {
        throw new BadRequestException(
          `Member is under penalty until ${member.penaltyUntil}. Cannot borrow books.`,
        );
      }
      throw new BadRequestException('Member has reached maximum borrowed books (2)');
    }

    // Verify book exists and is available
    const book = await this.bookService.getBookById(bookId);
    if (!book.isAvailable()) {
      throw new BadRequestException('Book is not available');
    }

    // Check if this book is already borrowed by another member
    const existingBorrow = await this.borrowRepository.findOne({
      where: {
        bookId: bookId,
        status: BorrowStatus.ACTIVE,
      },
    });

    if (existingBorrow) {
      throw new BadRequestException('This book is already borrowed by another member');
    }

    // Create borrow record
    const borrowRecord = new BorrowRecordEntity(memberId, bookId, new Date());
    const saved = await this.borrowRepository.save(borrowRecord);

    // Update member's borrowed books
    await this.memberService.addBorrowedBook(memberId, bookId);

    // Decrease book stock
    await this.bookService.decreaseStock(bookId);

    return this.mapToEntity(saved);
  }

  async returnBook(memberId: string, bookId: string): Promise<BorrowRecordEntity> {
    // Verify member exists
    const member = await this.memberService.getMemberById(memberId);

    // Find the active borrow record
    const borrowRecord = await this.borrowRepository.findOne({
      where: {
        memberId: memberId,
        bookId: bookId,
        status: BorrowStatus.ACTIVE,
      },
    });

    if (!borrowRecord) {
      throw new NotFoundException('Active borrow record not found for this member and book');
    }

    // Check if book is overdue and apply penalty
    const record = this.mapToEntity(borrowRecord);
    const daysOverdue = record.getDaysOverdue();
    if (daysOverdue > 0) {
      // Apply 3-day penalty
      await this.memberService.setPenalty(memberId, 3);
    }

    // Mark as returned
    const returnDate = new Date();
    record.returnBookRecord(returnDate);
    borrowRecord.returnDate = returnDate;
    borrowRecord.status = record.status;

    const updated = await this.borrowRepository.save(borrowRecord);

    // Update member's borrowed books
    await this.memberService.removeBorrowedBook(memberId, bookId);

    // Increase book stock
    await this.bookService.increaseStock(bookId);

    return this.mapToEntity(updated);
  }

  async getBorrowHistory(memberId: string): Promise<BorrowRecordEntity[]> {
    const records = await this.borrowRepository.find({
      where: { memberId },
      order: { borrowDate: 'DESC' },
    });
    return records.map((record) => this.mapToEntity(record));
  }

  async getActiveBorrows(): Promise<BorrowRecordEntity[]> {
    const records = await this.borrowRepository.find({
      where: { status: BorrowStatus.ACTIVE },
    });
    return records.map((record) => this.mapToEntity(record));
  }

  private mapToEntity(record: any): BorrowRecordEntity {
    const entity = new BorrowRecordEntity(record.memberId, record.bookId, record.borrowDate);
    entity.id = record.id;
    entity.returnDate = record.returnDate;
    entity.status = record.status as BorrowStatus;
    entity.createdAt = record.createdAt;
    entity.updatedAt = record.updatedAt;
    return entity;
  }
}
