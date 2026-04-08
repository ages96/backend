import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BookDatabaseEntity } from '../../infrastructure/database/entities/book.database.entity';
import { BookEntity } from '../../domain/entities/book.entity';
import { CreateBookDto, UpdateBookDto } from '../dtos/book.dto';

@Injectable()
export class BookService {
  constructor(
    @InjectRepository(BookDatabaseEntity)
    private bookRepository: Repository<BookDatabaseEntity>,
  ) {}

  async createBook(createBookDto: CreateBookDto): Promise<BookEntity> {
    const existingBook = await this.bookRepository.findOne({
      where: { code: createBookDto.code },
    });

    if (existingBook) {
      throw new BadRequestException(`Book with code ${createBookDto.code} already exists`);
    }

    const book = new BookEntity(
      createBookDto.code,
      createBookDto.title,
      createBookDto.author,
      createBookDto.stock,
    );

    const savedBook = await this.bookRepository.save(book);
    return this.mapToEntity(savedBook);
  }

  async getAllBooks(): Promise<BookEntity[]> {
    const books = await this.bookRepository.find();
    return books.map((book) => this.mapToEntity(book));
  }

  async getBookById(id: string): Promise<BookEntity> {
    const book = await this.bookRepository.findOne({ where: { id } });
    if (!book) {
      throw new NotFoundException(`Book with id ${id} not found`);
    }
    return this.mapToEntity(book);
  }

  async getBookByCode(code: string): Promise<BookEntity> {
    const book = await this.bookRepository.findOne({ where: { code } });
    if (!book) {
      throw new NotFoundException(`Book with code ${code} not found`);
    }
    return this.mapToEntity(book);
  }

  async updateBook(id: string, updateBookDto: UpdateBookDto): Promise<BookEntity> {
    const book = await this.getBookById(id);

    if (updateBookDto.title !== undefined) {
      book.title = updateBookDto.title;
    }
    if (updateBookDto.author !== undefined) {
      book.author = updateBookDto.author;
    }
    if (updateBookDto.stock !== undefined) {
      book.stock = updateBookDto.stock;
    }

    const updated = await this.bookRepository.save(book);
    return this.mapToEntity(updated);
  }

  async deleteBook(id: string): Promise<void> {
    const book = await this.getBookById(id);
    await this.bookRepository.remove(book as BookDatabaseEntity);
  }

  async decreaseStock(id: string): Promise<void> {
    const book = await this.getBookById(id);
    book.decreaseStock();
    await this.bookRepository.save(book);
  }

  async increaseStock(id: string): Promise<void> {
    const book = await this.getBookById(id);
    book.increaseStock();
    await this.bookRepository.save(book);
  }

  async getAvailableBooks(): Promise<BookEntity[]> {
    const books = await this.bookRepository.find();
    return books.filter((book) => book.stock > 0).map((book) => this.mapToEntity(book));
  }

  private mapToEntity(book: any): BookEntity {
    const entity = new BookEntity(book.code, book.title, book.author, book.stock);
    entity.id = book.id;
    entity.createdAt = book.createdAt;
    entity.updatedAt = book.updatedAt;
    return entity;
  }
}
