# Library System API

School Library Management REST API built with Node.js, Express, and MongoDB using Mongoose.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the project root:

```text
MONGO_URI=mongodb://localhost:27017/library-system
PORT=3000
```

3. Start the server:

```bash
npm start
```

4. For development with auto-reload:

```bash
npm run dev
```

## Available Endpoints

### Authors

- `POST /authors`
  - Create an author
  - Body: `{ "name": "Author Name", "bio": "Biography" }`

- `GET /authors`
  - Get all authors

- `GET /authors/:id`
  - Get a single author by ID

- `PUT /authors/:id`
  - Update an author
  - Body: `{ "name": "Updated Name", "bio": "Updated biography" }`

- `DELETE /authors/:id`
  - Delete an author

### Books

- `POST /books`
  - Create a book with one or more author IDs
  - Body example:

```json
{
  "title": "Learn Node.js",
  "isbn": "9781234567890",
  "authors": ["<authorId1>", "<authorId2>"]
}
```

- `GET /books`
  - Get all books
  - Supports query params:
    - `page` (default `1`)
    - `limit` (default `20`)
    - `search` (searches by title or author name)

- `GET /books/:id`
  - Get one book by ID
  - When a book is `OUT`, response includes populated `authors`, `borrowedBy`, and `issuedBy`

- `PUT /books/:id`
  - Update a book

- `DELETE /books/:id`
  - Delete a book

- `POST /books/:id/borrow`
  - Borrow a book
  - Requirements:
    - Book status must be `IN`
    - Body must include `studentId`, `attendantId`, and optional `returnDate`
  - Body example:

```json
{
  "studentId": "<studentId>",
  "attendantId": "<attendantId>",
  "returnDate": "2026-04-01"
}
```

- `POST /books/:id/return`
  - Return a book
  - Requirements:
    - Book status must be `OUT`

### Students

- `POST /students`
  - Create a student
  - Body: `{ "name": "Student Name", "email": "student@example.com", "studentId": "S123" }`

- `GET /students`
  - Get all students

- `GET /students/:id`
  - Get one student by ID

### Library Attendants

- `POST /attendants`
  - Create a library attendant
  - Body: `{ "name": "Attendant Name", "staffId": "A123" }`

- `GET /attendants`
  - Get all librarians/attendants

## Example Postman Flow

1. Create authors using `POST /authors`
2. Create students using `POST /students`
3. Create attendants using `POST /attendants`
4. Create a book using `POST /books`
5. Borrow the book using `POST /books/:id/borrow`
6. Return the book using `POST /books/:id/return`

## Notes

- Unique fields: `isbn`, `email`, `studentId`, `staffId`
- Validation errors and duplicate key errors return `400 Bad Request`
- If no `MONGO_URI` is configured, the app will fail to start
