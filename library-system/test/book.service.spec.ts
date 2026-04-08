import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BookService } from '../src/application/services/book.service';
import { BookDatabaseEntity } from '../src/infrastructure/database/entities/book.database.entity';
import { NotFoundException, BadRequestException } from '@nestjs/common';

describe('BookService', () => {
  let service: BookService;
  let repository: Repository<BookDatabaseEntity>;

  const mockBook: BookDatabaseEntity = {
    id: '1',
    code: 'JK-45',
    title: 'Harry Potter',
    author: 'J.K Rowling',
    stock: 1,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BookService,
        {
          provide: getRepositoryToken(BookDatabaseEntity),
          useValue: {
            findOne: jest.fn(),
            find: jest.fn(),
            save: jest.fn(),
            remove: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<BookService>(BookService);
    repository = module.get<Repository<BookDatabaseEntity>>(
      getRepositoryToken(BookDatabaseEntity),
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('createBook', () => {
    it('should create a book successfully', async () => {
      jest.spyOn(repository, 'findOne').mockResolvedValue(null);
      jest.spyOn(repository, 'save').mockResolvedValue(mockBook);

      const result = await service.createBook({
        code: 'JK-45',
        title: 'Harry Potter',
        author: 'J.K Rowling',
        stock: 1,
      });

      expect(result.code).toBe('JK-45');
      expect(result.title).toBe('Harry Potter');
    });

    it('should throw error if book code already exists', async () => {
      jest.spyOn(repository, 'findOne').mockResolvedValue(mockBook);

      await expect(
        service.createBook({
          code: 'JK-45',
          title: 'Harry Potter',
          author: 'J.K Rowling',
          stock: 1,
        }),
      ).rejects.toThrow(BadRequestException);
    });
  });

  describe('getBookById', () => {
    it('should return a book by id', async () => {
      jest.spyOn(repository, 'findOne').mockResolvedValue(mockBook);

      const result = await service.getBookById('1');
      expect(result.code).toBe('JK-45');
    });

    it('should throw NotFoundException if book not found', async () => {
      jest.spyOn(repository, 'findOne').mockResolvedValue(null);

      await expect(service.getBookById('999')).rejects.toThrow(NotFoundException);
    });
  });

  describe('getAllBooks', () => {
    it('should return all books', async () => {
      jest.spyOn(repository, 'find').mockResolvedValue([mockBook]);

      const result = await service.getAllBooks();
      expect(result).toHaveLength(1);
      expect(result[0].code).toBe('JK-45');
    });
  });

  describe('decreaseStock', () => {
    it('should decrease stock successfully', async () => {
      jest.spyOn(repository, 'findOne').mockResolvedValue(mockBook);
      jest.spyOn(repository, 'save').mockResolvedValue(mockBook);

      await service.decreaseStock('1');
      expect(repository.save).toHaveBeenCalled();
    });
  });
});
