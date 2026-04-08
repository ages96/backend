export class BookEntity {
  id?: string;
  code: string;
  title: string;
  author: string;
  stock: number;
  createdAt?: Date;
  updatedAt?: Date;

  constructor(code: string, title: string, author: string, stock: number) {
    this.code = code;
    this.title = title;
    this.author = author;
    this.stock = stock;
  }

  decreaseStock(): void {
    if (this.stock <= 0) {
      throw new Error('Book stock is empty');
    }
    this.stock--;
  }

  increaseStock(): void {
    this.stock++;
  }

  isAvailable(): boolean {
    return this.stock > 0;
  }
}
