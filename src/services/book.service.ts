import { BookRepository } from '../repositories/book.repository';
import { IBook } from '../interfaces/book.interface';

export class BookService {
  private bookRepository: BookRepository;

  constructor() {
    this.bookRepository = new BookRepository();
  }

  async createBook(bookData: IBook) {
    return await this.bookRepository.create(bookData);
  }

  async getAllBooks() {
    return await this.bookRepository.findAll();
  }

  async getBookById(id: string) {
    return await this.bookRepository.findById(id);
  }

  async updateBook(id: string, bookData: Partial<IBook>) {
    return await this.bookRepository.update(id, bookData);
  }

  async deleteBook(id: string) {
    return await this.bookRepository.delete(id);
  }
}