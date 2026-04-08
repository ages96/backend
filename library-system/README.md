<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

# Library Management System

A comprehensive **Backend Test Case** implementing a Library Management System API built with **NestJS**, **TypeScript**, **TypeORM**, **PostgreSQL**, and **Swagger**, following **Domain-Driven Design (DDD)** principles.

## 📋 Requirements Met

- ✅ **Framework**: NestJS with TypeScript
- ✅ **API Documentation**: Swagger/OpenAPI
- ✅ **Database**: PostgreSQL with TypeORM
- ✅ **Architecture**: Domain-Driven Design (DDD)
- ✅ **Testing**: Unit tests with Jest
- ✅ **Entities**: Member and Book
- ✅ **Use Cases**: Borrow books, Return books, Check books, Check members
- ✅ **Mock Data**: Included for Books and Members

## 🏗️ Project Structure

```
library-system/
├── src/
│   ├── domain/                    # Domain layer (business logic)
│   │   ├── entities/
│   │   │   ├── book.entity.ts
│   │   │   ├── member.entity.ts
│   │   │   └── borrow-record.entity.ts
│   │   └── value-objects/
│   │
│   ├── application/               # Application layer (use cases)
│   │   ├── services/
│   │   │   ├── book.service.ts
│   │   │   ├── member.service.ts
│   │   │   └── borrow.service.ts
│   │   └── dtos/
│   │       ├── book.dto.ts
│   │       └── member.dto.ts
│   │
│   ├── infrastructure/            # Infrastructure layer
│   │   └── database/
│   │       └── entities/
│   │
│   ├── presentation/              # Presentation layer (HTTP/Controllers)
│   │   └── controllers/
│   │
│   ├── app.module.ts
│   └── main.ts
├── test/
├── .env
└── package.json
```

## 🚀 Features

- ✅ Book Management (CRUD)
- ✅ Member Management (CRUD)
- ✅ Borrowing System with validation
- ✅ Penalty System (3-day ban after late return)
- ✅ Stock Management
- ✅ API Documentation with Swagger
- ✅ Unit Tests
- ✅ PostgreSQL Database

## 🛠️ Installation

```bash
cd library-system
npm install
```

## 🏃 Running

```bash
# Development
npm run start:dev

# Production
npm run build
npm run start

# http://localhost:3000/api/docs
```

## 🧪 Testing

```bash
npm test                # Unit tests
npm run test:cov       # Coverage report
npm run test:e2e       # E2E tests
```

## 📚 API Endpoints

- `POST /books` - Create book
- `GET /books` - Get all books
- `GET /books/available` - Available books
- `POST /members` - Create member
- `GET /members` - Get all members
- `POST /borrow/:memberId/borrow` - Borrow book
- `POST /borrow/:memberId/return` - Return book
- `GET /borrow/member/:memberId` - Borrow history
- `GET /borrow/active` - Active borrows

## 🎯 Business Rules Implemented

- Members can borrow max 2 books
- Borrowed books cannot be borrowed by others
- Late return (>7 days) triggers 3-day penalty
- Penalized members cannot borrow

## 📊 Mock Data

```javascript
// Books
[
  { code: "JK-45", title: "Harry Potter", author: "J.K Rowling", stock: 1 },
  { code: "SHR-1", title: "A Study in Scarlet", author: "Arthur Conan Doyle", stock: 1 },
  // ... more books
]

// Members
[
  { code: "M001", name: "Angga" },
  { code: "M002", name: "Ferry" },
  { code: "M003", name: "Putri" }
]
```

## 🏛️ Architecture Pattern: DDD

- **Domain Layer**: Core business entities and logic
- **Application Layer**: Use case services and DTOs
- **Infrastructure Layer**: Database and external services
- **Presentation Layer**: REST Controllers and API

## 📝 License

Open source - Educational and professional use

**Version**: 1.0.0
