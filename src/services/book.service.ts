import { BookRepository } from '../repositories/book.repository';
import { IBook } from '../interfaces/book.interface';

export class BookService {
  private bookRepository: BookRepository;

  constructor() {
    this.bookRepository = new BookRepository();
  }

  async createBook(bookData: IBook) {
    if (bookData.availableCopies > bookData.totalCopies) {
      throw new Error('Available copies cannot exceed total copies');
    }
    return await this.bookRepository.create(bookData);
  }

  async getAllBooks(query: {
    page?: string;
    limit?: string;
    search?: string;
    genre?: string;
    sortBy?: string;
    order?: 'asc' | 'desc';
  }) {
    const options = {
      page: query.page ? parseInt(query.page) : 1,
      limit: query.limit ? parseInt(query.limit) : 10,
      search: query.search,
      genre: query.genre,
      sortBy: query.sortBy || 'createdAt',
      order: query.order || 'desc' as 'asc' | 'desc'
    };

    return await this.bookRepository.findAll(options);
  }

  async getBookById(id: string) {
    const book = await this.bookRepository.findById(id);
    if (!book) {
      throw new Error('Book not found');
    }
    return book;
  }

  async updateBook(id: string, bookData: Partial<IBook>) {
    if (bookData.availableCopies && bookData.totalCopies) {
      if (bookData.availableCopies > bookData.totalCopies) {
        throw new Error('Available copies cannot exceed total copies');
      }
    }
    
    const book = await this.bookRepository.update(id, bookData);
    if (!book) {
      throw new Error('Book not found');
    }
    return book;
  }

  async deleteBook(id: string) {
    const book = await this.bookRepository.delete(id);
    if (!book) {
      throw new Error('Book not found');
    }
    return book;
  }
}