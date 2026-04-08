import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('members')
export class MemberDatabaseEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', unique: true })
  code: string;

  @Column({ type: 'varchar' })
  name: string;

  @Column({ type: 'simple-array', nullable: true })
  borrowedBooks: string[];

  @Column({ type: 'timestamp', nullable: true })
  penaltyUntil: Date;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
  updatedAt: Date;
}
