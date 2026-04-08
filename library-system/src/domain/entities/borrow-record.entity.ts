export enum BorrowStatus {
  ACTIVE = 'active',
  RETURNED = 'returned',
  OVERDUE = 'overdue',
}

export class BorrowRecordEntity {
  id?: string;
  memberId: string;
  bookId: string;
  borrowDate: Date;
  returnDate?: Date;
  status: BorrowStatus = BorrowStatus.ACTIVE;
  createdAt?: Date;
  updatedAt?: Date;

  constructor(memberId: string, bookId: string, borrowDate: Date) {
    this.memberId = memberId;
    this.bookId = bookId;
    this.borrowDate = borrowDate;
    this.status = BorrowStatus.ACTIVE;
  }

  returnBookRecord(returnDate: Date): void {
    this.returnDate = returnDate;
    this.status = BorrowStatus.RETURNED;
  }

  getDaysOverdue(currentDate: Date = new Date()): number {
    const dueDateDays = 7;
    const dueDateMs = this.borrowDate.getTime() + dueDateDays * 24 * 60 * 60 * 1000;
    const dueDate = new Date(dueDateMs);

    if (currentDate <= dueDate) {
      return 0;
    }

    const diffMs = currentDate.getTime() - dueDate.getTime();
    return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  }

  isOverdue(currentDate: Date = new Date()): boolean {
    return this.getDaysOverdue(currentDate) > 0 && this.status === BorrowStatus.ACTIVE;
  }
}
