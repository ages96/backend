import { IsString, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateBookDto {
  @ApiProperty({ example: 'JK-45', description: 'Book code' })
  @IsString()
  code: string;

  @ApiProperty({ example: 'Harry Potter', description: 'Book title' })
  @IsString()
  title: string;

  @ApiProperty({ example: 'J.K Rowling', description: 'Author name' })
  @IsString()
  author: string;

  @ApiProperty({ example: 1, description: 'Stock quantity' })
  @IsNumber()
  stock: number;
}

export class UpdateBookDto {
  @ApiProperty({ example: 'Harry Potter', description: 'Book title', required: false })
  @IsOptional()
  @IsString()
  title?: string;

  @ApiProperty({ example: 'J.K Rowling', description: 'Author name', required: false })
  @IsOptional()
  @IsString()
  author?: string;

  @ApiProperty({ example: 1, description: 'Stock quantity', required: false })
  @IsOptional()
  @IsNumber()
  stock?: number;
}

export class BookResponseDto {
  @ApiProperty({ description: 'Book ID' })
  id: string;

  @ApiProperty({ example: 'JK-45', description: 'Book code' })
  code: string;

  @ApiProperty({ example: 'Harry Potter', description: 'Book title' })
  title: string;

  @ApiProperty({ example: 'J.K Rowling', description: 'Author name' })
  author: string;

  @ApiProperty({ example: 1, description: 'Available stock' })
  stock: number;

  @ApiProperty({ description: 'Created at timestamp' })
  createdAt: Date;

  @ApiProperty({ description: 'Updated at timestamp' })
  updatedAt: Date;
}
