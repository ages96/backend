import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MemberService } from '../src/application/services/member.service';
import { MemberDatabaseEntity } from '../src/infrastructure/database/entities/member.database.entity';
import { NotFoundException, BadRequestException } from '@nestjs/common';

describe('MemberService', () => {
  let service: MemberService;
  let repository: Repository<MemberDatabaseEntity>;

  const mockMember: MemberDatabaseEntity = {
    id: '1',
    code: 'M001',
    name: 'Angga',
    borrowedBooks: [],
    penaltyUntil: new Date(Date.now() - 1000), // Past date
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MemberService,
        {
          provide: getRepositoryToken(MemberDatabaseEntity),
          useValue: {
            findOne: jest.fn(),
            find: jest.fn(),
            save: jest.fn(),
            remove: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<MemberService>(MemberService);
    repository = module.get<Repository<MemberDatabaseEntity>>(
      getRepositoryToken(MemberDatabaseEntity),
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('createMember', () => {
    it('should create a member successfully', async () => {
      jest.spyOn(repository, 'findOne').mockResolvedValue(null);
      jest.spyOn(repository, 'save').mockResolvedValue(mockMember);

      const result = await service.createMember({
        code: 'M001',
        name: 'Angga',
      });

      expect(result.code).toBe('M001');
      expect(result.name).toBe('Angga');
    });

    it('should throw error if member code already exists', async () => {
      jest.spyOn(repository, 'findOne').mockResolvedValue(mockMember);

      await expect(
        service.createMember({
          code: 'M001',
          name: 'Angga',
        }),
      ).rejects.toThrow(BadRequestException);
    });
  });

  describe('getMemberById', () => {
    it('should return a member by id', async () => {
      jest.spyOn(repository, 'findOne').mockResolvedValue(mockMember);

      const result = await service.getMemberById('1');
      expect(result.code).toBe('M001');
      expect(result.name).toBe('Angga');
    });

    it('should throw NotFoundException if member not found', async () => {
      jest.spyOn(repository, 'findOne').mockResolvedValue(null);

      await expect(service.getMemberById('999')).rejects.toThrow(NotFoundException);
    });
  });

  describe('canBorrow', () => {
    it('should return true when member can borrow', async () => {
      const member = new (require('../src/domain/entities/member.entity').MemberEntity)(
        'M001',
        'Angga',
      );
      expect(member.canBorrow()).toBe(true);
    });

    it('should return false when member has 2 borrowed books', async () => {
      const member = new (require('../src/domain/entities/member.entity').MemberEntity)(
        'M001',
        'Angga',
      );
      member.borrowedBooks = ['book1', 'book2'];
      expect(member.canBorrow()).toBe(false);
    });
  });
});
