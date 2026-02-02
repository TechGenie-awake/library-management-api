# Library Management API

A RESTful API for managing library books built with TypeScript, Express, and MongoDB using clean OOP architecture.

## Features

### Core CRUD Operations
- ✅ Create new books
- ✅ Get all books / Get single book
- ✅ Update book details
- ✅ Delete books

### Extra Features
- ✅ **Pagination** - Control number of results per page
- ✅ **Search** - Search books by title or author
- ✅ **Filter** - Filter books by genre
- ✅ **Sort** - Sort by title, author, or published year
- ✅ **Validation** - Input validation and error handling
- ✅ **Clean OOP Structure** - Repository → Service → Controller pattern

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **TypeScript** - Type safety
- **MongoDB** - Database
- **Mongoose** - ODM

## Project Structure
```
src/
├── config/           # Database configuration
├── controllers/      # HTTP request handlers
├── interfaces/       # TypeScript interfaces
├── models/          # Mongoose schemas
├── repositories/    # Database operations
├── routes/          # API routes
├── services/        # Business logic
├── app.ts           # Express app setup
└── server.ts        # Entry point
```

## Installation

1. **Clone the repository:**
```bash
git clone https://github.com/YOUR_USERNAME/library-management-api.git
cd library-management-api
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create `.env` file:**
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/library-db
NODE_ENV=development
```

4. **Run the server:**
```bash
npm run dev
```

Server will start on `http://localhost:3000`

## API Endpoints

### Books

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/books` | Create a new book |
| GET | `/api/books` | Get all books (with query options) |
| GET | `/api/books/:id` | Get a single book by ID |
| PUT | `/api/books/:id` | Update a book |
| DELETE | `/api/books/:id` | Delete a book |

### Query Parameters

- `page` - Page number for pagination (default: 1)
- `limit` - Number of results per page (default: 10)
- `search` - Search in title or author
- `genre` - Filter by genre
- `sortBy` - Sort by field (title, author, publishedYear)
- `order` - Sort order (asc, desc)

## Example Requests

### Create a Book
```bash
POST /api/books
Content-Type: application/json

{
  "title": "1984",
  "author": "George Orwell",
  "isbn": "978-0451524935",
  "publishedYear": 1949,
  "genre": "Fiction",
  "totalCopies": 10,
  "availableCopies": 8
}
```

### Get Books with Pagination
```bash
GET /api/books?page=1&limit=5
```

### Search Books
```bash
GET /api/books?search=harry
```

### Filter by Genre
```bash
GET /api/books?genre=Fiction
```

### Sort Books
```bash
GET /api/books?sortBy=publishedYear&order=desc
```

### Combined Query
```bash
GET /api/books?page=1&limit=5&genre=Fiction&sortBy=title&order=asc
```

## OOP Architecture

### Repository Layer
Handles all database operations (CRUD, queries)

### Service Layer
Contains business logic and validation rules

### Controller Layer
Handles HTTP requests/responses and calls service methods

This separation ensures:
- Clean code organization
- Easy testing
- Maintainability
- Single Responsibility Principle

## Scripts

- `npm run dev` - Run in development mode with auto-reload
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Run compiled JavaScript

## Author

[Your Name]