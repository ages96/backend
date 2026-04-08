import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
} from '@nestjs/swagger';
import { BookService } from '../../application/services/book.service';
import { CreateBookDto, UpdateBookDto, BookResponseDto } from '../../application/dtos/book.dto';

@ApiTags('Books')
@Controller('books')
export class BookController {
  constructor(private bookService: BookService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new book' })
  @ApiResponse({
    status: 201,
    description: 'Book created successfully',
    type: BookResponseDto,
  })
  async createBook(@Body() createBookDto: CreateBookDto): Promise<BookResponseDto> {
    const book = await this.bookService.createBook(createBookDto);
    return this.mapToResponse(book);
  }

  @Get()
  @ApiOperation({ summary: 'Get all books' })
  @ApiResponse({
    status: 200,
    description: 'List of all books',
    type: [BookResponseDto],
  })
  async getAllBooks(): Promise<BookResponseDto[]> {
    const books = await this.bookService.getAllBooks();
    return books.map((book) => this.mapToResponse(book));
  }

  @Get('available')
  @ApiOperation({ summary: 'Get available books (with stock > 0)' })
  @ApiResponse({
    status: 200,
    description: 'List of available books',
    type: [BookResponseDto],
  })
  async getAvailableBooks(): Promise<BookResponseDto[]> {
    const books = await this.bookService.getAvailableBooks();
    return books.map((book) => this.mapToResponse(book));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a book by ID' })
  @ApiParam({ name: 'id', description: 'Book ID' })
  @ApiResponse({
    status: 200,
    description: 'Book details',
    type: BookResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Book not found' })
  async getBookById(@Param('id') id: string): Promise<BookResponseDto> {
    const book = await this.bookService.getBookById(id);
    return this.mapToResponse(book);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a book' })
  @ApiParam({ name: 'id', description: 'Book ID' })
  @ApiResponse({
    status: 200,
    description: 'Book updated successfully',
    type: BookResponseDto,
  })
  async updateBook(
    @Param('id') id: string,
    @Body() updateBookDto: UpdateBookDto,
  ): Promise<BookResponseDto> {
    const book = await this.bookService.updateBook(id, updateBookDto);
    return this.mapToResponse(book);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a book' })
  @ApiParam({ name: 'id', description: 'Book ID' })
  @ApiResponse({ status: 204, description: 'Book deleted successfully' })
  async deleteBook(@Param('id') id: string): Promise<void> {
    return this.bookService.deleteBook(id);
  }

  private mapToResponse(book: any): BookResponseDto {
    return {
      id: book.id || '',
      code: book.code,
      title: book.title,
      author: book.author,
      stock: book.stock,
      createdAt: book.createdAt,
      updatedAt: book.updatedAt,
    };
  }
}
