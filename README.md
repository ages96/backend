# Backend Test Case - Complete Solution

A comprehensive backend test case project containing a **Library Management System** with DDD architecture and **Algorithm Solutions**.

## Project Contents

### 1. **Library Management System** (`/library-system`)
A production-ready NestJS application implementing a complete library management system with Domain-Driven Design principles.

**Key Features:**
- Book management (CRUD)
- Member management (CRUD)
- Advanced borrowing system
- Penalty system for late returns
- Stock management
- API documentation (Swagger)
- Comprehensive unit tests
- PostgreSQL database
- DDD architecture

**Technology Stack:**
- NestJS (Framework)
- TypeScript (Language)
- TypeORM (ORM)
- PostgreSQL (Database)
- Swagger (API Docs)
- Jest (Testing)

**Quick Start:**
```bash
cd library-system
npm install
npm run start:dev
# Visit: http://localhost:3000/api/docs
```

---

### 2. **Algorithm Solutions** (`/algoritma`)
Four algorithm challenges solved in TypeScript with comprehensive test cases and explanations.

**Challenges:**
1. **Reverse Alphabet** - Reverse characters while keeping numbers at end
2. **Longest Word** - Find longest word in a sentence
3. **Count Occurrences** - Count query word occurrences in input array
4. **Diagonal Difference** - Calculate matrix diagonal difference

**Quick Start:**
```bash
cd algoritma
npm install
npm run test:all
```

---

## Directory Structure

```
backend-test/
├── library-system/              # NestJS Library Management System
│   ├── src/
│   │   ├── domain/             # Domain entities & business logic
│   │   ├── application/        # Services & DTOs
│   │   ├── infrastructure/     # Database configuration
│   │   ├── presentation/       # Controllers & HTTP layer
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── test/                   # Unit & E2E tests
│   ├── .env                    # Environment config
│   ├── package.json
│   └── README.md
│
└── algoritma/                  # Algorithm Solutions
    ├── 1-reverse-alphabet.ts
    ├── 2-longest-word.ts
    ├── 3-count-occurrences.ts
    ├── 4-diagonal-difference.ts
    ├── package.json
    ├── tsconfig.json
    └── README.md
```

---

## Requirements Fulfillment

### Backend Test Case Requirements

1. **Framework**: NestJS with TypeScript
2. **API Documentation**: Swagger (OpenAPI)
3. **Database**: PostgreSQL with TypeORM
4. **Architecture**: Domain-Driven Design (DDD)
5. **Testing**: Unit tests with Jest
6. **Entities**: Book, Member, BorrowRecord
7. **Use Cases**:
   - Members borrow books (max 2, with validation)
   - Members return books (with penalty tracking)
   - Check available books
   - Check members and their borrowed books
8. **Mock Data**: Provided for Books and Members
9. **Extra Features**:
   - Implements DDD Pattern
   - Unit Testing
   - Penalty System
   - Stock Management

### Algorithm Requirements

1. **Reverse Alphabet** - Reverse alphabets, numbers at end
2. **Longest Word** - Find longest word in sentence
3. **Count Occurrences** - Count word occurrences
4. **Diagonal Difference** - Matrix diagonal calculation

---

## Getting Started

### Prerequisites
- Node.js (v16+)
- npm
- PostgreSQL (v12+)

### Installation & Running

#### Library Management System
```bash
cd library-system

# Install dependencies
npm install

# Configure database in .env
# DB_HOST=localhost
# DB_PORT=5432
# DB_USER=postgres
# DB_PASSWORD=your_password
# DB_NAME=library_system

# Start development server
npm run start:dev

# Run tests
npm test

# Open API docs
# http://localhost:3000/api/docs
```

#### Algorithm Solutions
```bash
cd algoritma

# Install dependencies
npm install

# Run all solutions
npm run test:all

# Or run individual challenges
npm run test:1
npm run test:2
npm run test:3
npm run test:4
```

---

## API Endpoints Summary

### Books
- `POST /books` - Create book
- `GET /books` - List all books
- `GET /books/available` - List available books
- `GET /books/:id` - Get book details
- `PUT /books/:id` - Update book
- `DELETE /books/:id` - Delete book

### Members
- `POST /members` - Create member
- `GET /members` - List all members
- `GET /members/:id` - Get member details
- `PUT /members/:id` - Update member
- `DELETE /members/:id` - Delete member

### Borrowing
- `POST /borrow/:memberId/borrow` - Borrow book
- `POST /borrow/:memberId/return` - Return book
- `GET /borrow/member/:memberId` - Get borrow history
- `GET /borrow/active` - Get active borrows

---

## Architecture Pattern: DDD

The Library Management System follows Domain-Driven Design with clear separation:

```
┌─────────────────────────────────────────────────┐
│         Presentation Layer (HTTP)               │
│      Controllers → Swagger Documentation        │
└────────────────────┬────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────┐
│      Application Layer (Use Cases/Services)     │
│      Business Logic Orchestration & DTOs        │
└────────────────────┬────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────┐
│         Domain Layer (Pure Business Logic)      │
│    Entities, Value Objects, Business Rules     │
└────────────────────┬────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────┐
│  Infrastructure Layer (Database & External)    │
│      TypeORM Entities, Database Config         │
└─────────────────────────────────────────────────┘
```

---

## Testing

### Unit Tests
```bash
cd library-system

# Run all tests
npm test

# Run with coverage
npm run test:cov

# Watch mode
npm run test:watch
```

**Test Coverage:**
- BookService (CRUD, stock management)
- MemberService (member management, penalties)
- BorrowService (borrow logic, validation)
- Controllers (API endpoints)

---

## Business Rules Implemented

### Borrowing Constraints
- Members cannot borrow more than 2 books
- Borrowed books cannot be borrowed by other members
- Member cannot borrow if currently penalized
- Members must not be under penalty to borrow

### Return Constraints
- Only the member who borrowed can return it
- Late return (>7 days) triggers 3-day penalty
- Penalty prevents borrowing for 3 days

### Stock Management
- Stock decreases on borrow
- Stock increases on return
- Cannot borrow unavailable books

---

## Development Notes

### Key Technologies
- **NestJS**: Progressive Node.js framework
- **TypeScript**: Type-safe development
- **TypeORM**: SQL ORM with PostgreSQL support
- **Swagger**: API documentation
- **Jest**: Testing framework
- **class-validator**: Input validation
- **class-transformer**: DTO transformations

### Code Quality
- Type-safe with TypeScript
- Follows SOLID principles
- Comprehensive error handling
- Input validation on all endpoints
- Detailed Swagger documentation

### Best Practices Implemented
- DDD architecture
- Separation of concerns
- SOLID principles
- Dependency injection
- Error handling
- Input validation
- Unit testing
- API documentation
- Environment configuration
- Clean code principles

**Project Status**: Complete
**Version**: 1.0.0
**Last Updated**: 2024
