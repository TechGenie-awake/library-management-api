import { Request, Response } from 'express';
import { BookService } from '../services/book.service';

export class BookController {
  private bookService: BookService;

  constructor() {
    this.bookService = new BookService();
  }

  createBook = async (req: Request, res: Response) => {
    try {
      const book = await this.bookService.createBook(req.body);
      res.status(201).json(book);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  };

  getAllBooks = async (req: Request, res: Response) => {
    try {
      const result = await this.bookService.getAllBooks(req.query as any);
      res.status(200).json(result);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  };

  getBookById = async (req: Request, res: Response) => {
    try {
      const book = await this.bookService.getBookById(req.params.id as string);
      res.status(200).json(book);
    } catch (error: any) {
      if (error.message === 'Book not found') {
        return res.status(404).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  };

  updateBook = async (req: Request, res: Response) => {
    try {
      const book = await this.bookService.updateBook(req.params.id as string, req.body);
      res.status(200).json(book);
    } catch (error: any) {
      if (error.message === 'Book not found') {
        return res.status(404).json({ error: error.message });
      }
      res.status(400).json({ error: error.message });
    }
  };

  deleteBook = async (req: Request, res: Response) => {
    try {
      await this.bookService.deleteBook(req.params.id as string);
      res.status(200).json({ message: 'Book deleted successfully' });
    } catch (error: any) {
      if (error.message === 'Book not found') {
        return res.status(404).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  };
}