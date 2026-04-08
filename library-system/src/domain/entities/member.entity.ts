export class MemberEntity {
  id?: string;
  code: string;
  name: string;
  borrowedBooks: string[] = [];
  penaltyUntil?: Date;
  createdAt?: Date;
  updatedAt?: Date;

  constructor(code: string, name: string) {
    this.code = code;
    this.name = name;
    this.borrowedBooks = [];
  }

  canBorrow(): boolean {
    if (this.borrowedBooks.length >= 2) {
      return false;
    }

    if (this.penaltyUntil && this.penaltyUntil > new Date()) {
      return false;
    }

    return true;
  }

  borrowBook(bookId: string): void {
    if (!this.canBorrow()) {
      throw new Error('Member cannot borrow books');
    }
    this.borrowedBooks.push(bookId);
  }

  returnBook(bookId: string): void {
    const index = this.borrowedBooks.indexOf(bookId);
    if (index === -1) {
      throw new Error('Member did not borrow this book');
    }
    this.borrowedBooks.splice(index, 1);
  }

  setBorrowedBooks(bookIds: string[]): void {
    this.borrowedBooks = bookIds;
  }

  hasBorrowedBook(bookId: string): boolean {
    return this.borrowedBooks.includes(bookId);
  }

  setPenalty(daysCount: number): void {
    const penaltyDate = new Date();
    penaltyDate.setDate(penaltyDate.getDate() + daysCount);
    this.penaltyUntil = penaltyDate;
  }

  isUnderPenalty(): boolean {
    if (!this.penaltyUntil) return false;
    return this.penaltyUntil > new Date();
  }

  getBorrowedBooksCount(): number {
    return this.borrowedBooks.length;
  }
}
