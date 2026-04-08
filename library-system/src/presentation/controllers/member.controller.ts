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
import { MemberService } from '../../application/services/member.service';
import { CreateMemberDto, UpdateMemberDto, MemberResponseDto } from '../../application/dtos/member.dto';

@ApiTags('Members')
@Controller('members')
export class MemberController {
  constructor(private memberService: MemberService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new member' })
  @ApiResponse({
    status: 201,
    description: 'Member created successfully',
    type: MemberResponseDto,
  })
  async createMember(@Body() createMemberDto: CreateMemberDto): Promise<MemberResponseDto> {
    const member = await this.memberService.createMember(createMemberDto);
    return this.mapToResponse(member);
  }

  @Get()
  @ApiOperation({ summary: 'Get all members with their borrow information' })
  @ApiResponse({
    status: 200,
    description: 'List of all members',
    type: [MemberResponseDto],
  })
  async getAllMembers(): Promise<MemberResponseDto[]> {
    const members = await this.memberService.getAllMembers();
    return members.map((member) => this.mapToResponse(member));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a member by ID' })
  @ApiParam({ name: 'id', description: 'Member ID' })
  @ApiResponse({
    status: 200,
    description: 'Member details',
    type: MemberResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Member not found' })
  async getMemberById(@Param('id') id: string): Promise<MemberResponseDto> {
    const member = await this.memberService.getMemberById(id);
    return this.mapToResponse(member);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a member' })
  @ApiParam({ name: 'id', description: 'Member ID' })
  @ApiResponse({
    status: 200,
    description: 'Member updated successfully',
    type: MemberResponseDto,
  })
  async updateMember(
    @Param('id') id: string,
    @Body() updateMemberDto: UpdateMemberDto,
  ): Promise<MemberResponseDto> {
    const member = await this.memberService.updateMember(id, updateMemberDto);
    return this.mapToResponse(member);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a member' })
  @ApiParam({ name: 'id', description: 'Member ID' })
  @ApiResponse({ status: 204, description: 'Member deleted successfully' })
  async deleteMember(@Param('id') id: string): Promise<void> {
    return this.memberService.deleteMember(id);
  }

  private mapToResponse(member: any): MemberResponseDto {
    return {
      id: member.id,
      code: member.code,
      name: member.name,
      borrowedBooksCount: member.getBorrowedBooksCount(),
      underPenalty: member.isUnderPenalty(),
      penaltyUntil: member.penaltyUntil || null,
      createdAt: member.createdAt,
      updatedAt: member.updatedAt,
    };
  }
}
