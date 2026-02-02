import { BookModel } from '../models/book.model';
import { IBook } from '../interfaces/book.interface';

export class BookRepository {
  
  async create(bookData: IBook) {
    return await BookModel.create(bookData);
  }

  async findAll() {
    return await BookModel.find();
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