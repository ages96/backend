import {
  Controller,
  Post,
  Get,
  Param,
  Body,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
} from '@nestjs/swagger';
import { BorrowService } from '../../application/services/borrow.service';
import { BookService } from '../../application/services/book.service';
import { BorrowBookDto, ReturnBookDto, BorrowResponseDto } from '../../application/dtos/member.dto';

@ApiTags('Borrowing')
@Controller('borrow')
export class BorrowController {
  constructor(
    private borrowService: BorrowService,
    private bookService: BookService,
  ) {}

  @Post(':memberId/borrow')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Member borrow a book' })
  @ApiParam({ name: 'memberId', description: 'Member ID' })
  @ApiResponse({
    status: 201,
    description: 'Book borrowed successfully',
    type: BorrowResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Cannot borrow book - conditions not met' })
  @ApiResponse({ status: 404, description: 'Member or Book not found' })
  async borrowBook(
    @Param('memberId') memberId: string,
    @Body() borrowBookDto: BorrowBookDto,
  ): Promise<BorrowResponseDto> {
    const borrowRecord = await this.borrowService.borrowBook(memberId, borrowBookDto.bookId);
    const book = await this.bookService.getBookById(borrowBookDto.bookId);
    return this.mapToResponse(borrowRecord, book.code);
  }

  @Post(':memberId/return')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Member return a book' })
  @ApiParam({ name: 'memberId', description: 'Member ID' })
  @ApiResponse({
    status: 200,
    description: 'Book returned successfully',
    type: BorrowResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Invalid return - conditions not met' })
  @ApiResponse({ status: 404, description: 'Member, Book, or Borrow record not found' })
  async returnBook(
    @Param('memberId') memberId: string,
    @Body() returnBookDto: ReturnBookDto,
  ): Promise<BorrowResponseDto> {
    const borrowRecord = await this.borrowService.returnBook(memberId, returnBookDto.bookId);
    const book = await this.bookService.getBookById(returnBookDto.bookId);
    return this.mapToResponse(borrowRecord, book.code);
  }

  @Get('member/:memberId')
  @ApiOperation({ summary: 'Get borrow history for a member' })
  @ApiParam({ name: 'memberId', description: 'Member ID' })
  @ApiResponse({
    status: 200,
    description: 'Borrow history',
    type: [BorrowResponseDto],
  })
  async getBorrowHistory(@Param('memberId') memberId: string): Promise<BorrowResponseDto[]> {
    const records = await this.borrowService.getBorrowHistory(memberId);
    const responses: BorrowResponseDto[] = [];

    for (const record of records) {
      const book = await this.bookService.getBookById(record.bookId);
      responses.push(this.mapToResponse(record, book.code));
    }

    return responses;
  }

  @Get('active')
  @ApiOperation({ summary: 'Get all active borrow records' })
  @ApiResponse({
    status: 200,
    description: 'List of active borrow records',
    type: [BorrowResponseDto],
  })
  async getActiveBorrows(): Promise<BorrowResponseDto[]> {
    const records = await this.borrowService.getActiveBorrows();
    const responses: BorrowResponseDto[] = [];

    for (const record of records) {
      const book = await this.bookService.getBookById(record.bookId);
      responses.push(this.mapToResponse(record, book.code));
    }

    return responses;
  }

  private mapToResponse(borrowRecord: any, bookCode: string): BorrowResponseDto {
    return {
      id: borrowRecord.id,
      memberId: borrowRecord.memberId,
      bookId: borrowRecord.bookId,
      bookCode: bookCode,
      borrowDate: borrowRecord.borrowDate,
      returnDate: borrowRecord.returnDate || null,
      status: borrowRecord.status,
      isOverdue: borrowRecord.isOverdue(),
      daysOverdue: borrowRecord.getDaysOverdue(),
    };
  }
}
