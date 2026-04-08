import { IsString, IsOptional, IsArray } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateMemberDto {
  @ApiProperty({ example: 'M001', description: 'Member code' })
  @IsString()
  code: string;

  @ApiProperty({ example: 'Angga', description: 'Member name' })
  @IsString()
  name: string;
}

export class UpdateMemberDto {
  @ApiProperty({ example: 'Angga', description: 'Member name', required: false })
  @IsOptional()
  @IsString()
  name?: string;
}

export class MemberResponseDto {
  @ApiProperty({ description: 'Member ID' })
  id: string;

  @ApiProperty({ example: 'M001', description: 'Member code' })
  code: string;

  @ApiProperty({ example: 'Angga', description: 'Member name' })
  name: string;

  @ApiProperty({ example: 1, description: 'Number of borrowed books' })
  borrowedBooksCount: number;

  @ApiProperty({ example: false, description: 'Is member under penalty' })
  underPenalty: boolean;

  @ApiProperty({ description: 'Penalty until date', nullable: true })
  penaltyUntil: Date | null;

  @ApiProperty({ description: 'Created at timestamp' })
  createdAt: Date;

  @ApiProperty({ description: 'Updated at timestamp' })
  updatedAt: Date;
}

export class BorrowBookDto {
  @ApiProperty({ description: 'Book ID to borrow' })
  @IsString()
  bookId: string;
}

export class ReturnBookDto {
  @ApiProperty({ description: 'Book ID to return' })
  @IsString()
  bookId: string;
}

export class BorrowResponseDto {
  @ApiProperty({ description: 'Borrow record ID' })
  id: string;

  @ApiProperty({ description: 'Member ID' })
  memberId: string;

  @ApiProperty({ description: 'Book ID' })
  bookId: string;

  @ApiProperty({ description: 'Book code' })
  bookCode: string;

  @ApiProperty({ description: 'Borrow date' })
  borrowDate: Date;

  @ApiProperty({ description: 'Return date', nullable: true })
  returnDate: Date | null;

  @ApiProperty({ example: 'active', description: 'Borrow status' })
  status: string;

  @ApiProperty({ example: false, description: 'Is overdue' })
  isOverdue: boolean;

  @ApiProperty({ example: 0, description: 'Days overdue' })
  daysOverdue: number;
}
