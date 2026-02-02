import { BookModel } from '../models/book.model';
import { IBook } from '../interfaces/book.interface';

export class BookRepository {
  
  async create(bookData: IBook) {
    return await BookModel.create(bookData);
  }

  async findAll(options: {
    page?: number;
    limit?: number;
    search?: string;
    genre?: string;
    sortBy?: string;
    order?: 'asc' | 'desc';
  } = {}) {
    const { page = 1, limit = 10, search, genre, sortBy = 'createdAt', order = 'desc' } = options;

    const filter: any = {};
    
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { author: { $regex: search, $options: 'i' } }
      ];
    }
    
    if (genre) {
      filter.genre = genre;
    }

    const skip = (page - 1) * limit;

    const sort: any = {};
    sort[sortBy] = order === 'asc' ? 1 : -1;

    const books = await BookModel
      .find(filter)
      .sort(sort)
      .skip(skip)
      .limit(limit);

    const total = await BookModel.countDocuments(filter);

    return {
      books,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalBooks: total,
        booksPerPage: limit
      }
    };
  }

  async findById(id: string) {
    return await BookModel.findById(id);
  }

  async update(id: string, bookData: Partial<IBook>) {
    return await BookModel.findByIdAndUpdate(id, bookData, { new: true });
  }

  async delete(id: string) {
    return await BookModel.findByIdAndDelete(id);
  }
}