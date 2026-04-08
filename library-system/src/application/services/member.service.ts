import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MemberDatabaseEntity } from '../../infrastructure/database/entities/member.database.entity';
import { MemberEntity } from '../../domain/entities/member.entity';
import { CreateMemberDto, UpdateMemberDto } from '../dtos/member.dto';

@Injectable()
export class MemberService {
  constructor(
    @InjectRepository(MemberDatabaseEntity)
    private memberRepository: Repository<MemberDatabaseEntity>,
  ) {}

  async createMember(createMemberDto: CreateMemberDto): Promise<MemberEntity> {
    const existingMember = await this.memberRepository.findOne({
      where: { code: createMemberDto.code },
    });

    if (existingMember) {
      throw new BadRequestException(`Member with code ${createMemberDto.code} already exists`);
    }

    const member = new MemberEntity(createMemberDto.code, createMemberDto.name);
    member.borrowedBooks = [];

    const savedMember = await this.memberRepository.save(member);
    return this.mapToEntity(savedMember);
  }

  async getAllMembers(): Promise<MemberEntity[]> {
    const members = await this.memberRepository.find();
    return members.map((member) => this.mapToEntity(member));
  }

  async getMemberById(id: string): Promise<MemberEntity> {
    const member = await this.memberRepository.findOne({ where: { id } });
    if (!member) {
      throw new NotFoundException(`Member with id ${id} not found`);
    }
    return this.mapToEntity(member);
  }

  async getMemberByCode(code: string): Promise<MemberEntity> {
    const member = await this.memberRepository.findOne({ where: { code } });
    if (!member) {
      throw new NotFoundException(`Member with code ${code} not found`);
    }
    return this.mapToEntity(member);
  }

  async updateMember(id: string, updateMemberDto: UpdateMemberDto): Promise<MemberEntity> {
    const member = await this.getMemberById(id);

    if (updateMemberDto.name !== undefined) {
      member.name = updateMemberDto.name;
    }

    const updated = await this.memberRepository.save(member);
    return this.mapToEntity(updated);
  }

  async deleteMember(id: string): Promise<void> {
    const member = await this.getMemberById(id);
    await this.memberRepository.remove(member as MemberDatabaseEntity);
  }

  async addBorrowedBook(id: string, bookId: string): Promise<MemberEntity> {
    const member = await this.getMemberById(id);
    member.borrowBook(bookId);
    const updated = await this.memberRepository.save(member);
    return this.mapToEntity(updated);
  }

  async removeBorrowedBook(id: string, bookId: string): Promise<MemberEntity> {
    const member = await this.getMemberById(id);
    member.returnBook(bookId);
    const updated = await this.memberRepository.save(member);
    return this.mapToEntity(updated);
  }

  async setPenalty(id: string, penaltyDays: number): Promise<MemberEntity> {
    const member = await this.getMemberById(id);
    member.setPenalty(penaltyDays);
    const updated = await this.memberRepository.save(member);
    return this.mapToEntity(updated);
  }

  private mapToEntity(member: any): MemberEntity {
    const entity = new MemberEntity(member.code, member.name);
    entity.id = member.id;
    entity.borrowedBooks = member.borrowedBooks || [];
    entity.penaltyUntil = member.penaltyUntil;
    entity.createdAt = member.createdAt;
    entity.updatedAt = member.updatedAt;
    return entity;
  }
}
