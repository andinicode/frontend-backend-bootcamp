# Bookshelf API

A RESTful API for managing a bookshelf — supports adding, retrieving, updating, and deleting books.

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm

### Installation

```bash
git clone https://github.com/your-username/bookshelf-api.git
cd bookshelf-api
npm install
```

### Running the Server

```bash
npm start
```

The server will run on **http://localhost:9000**

---

## API Endpoints

### 1. Add a Book

**POST** `/books`

Request Body:

```json
{
  "name": "Clean Code",
  "year": 2008,
  "author": "Robert C. Martin",
  "summary": "A handbook of agile software craftsmanship",
  "publisher": "Prentice Hall",
  "pageCount": 431,
  "readPage": 100,
  "reading": true
}
```

Response `201`:

```json
{
  "status": "success",
  "message": "Buku berhasil ditambahkan",
  "data": {
    "bookId": "1693548000000"
  }
}
```

---

### 2. Get All Books

**GET** `/books`

Optional Query Parameters:
| Parameter | Description |
|-----------|-------------|
| `name` | Filter by book name (case-insensitive) |
| `reading` | `0` = not reading, `1` = reading |
| `finished` | `0` = not finished, `1` = finished |

Response `200`:

```json
{
  "status": "success",
  "data": {
    "books": [
      {
        "id": "1693548000000",
        "name": "Clean Code",
        "publisher": "Prentice Hall"
      }
    ]
  }
}
```

---

### 3. Get Book Detail

**GET** `/books/{bookId}`

Response `200`:

```json
{
  "status": "success",
  "data": {
    "book": {
      "id": "1693548000000",
      "name": "Clean Code",
      "year": 2008,
      "author": "Robert C. Martin",
      "summary": "A handbook of agile software craftsmanship",
      "publisher": "Prentice Hall",
      "pageCount": 431,
      "readPage": 100,
      "finished": false,
      "reading": true,
      "insertedAt": "2023-09-01T00:00:00.000Z",
      "updatedAt": "2023-09-01T00:00:00.000Z"
    }
  }
}
```

Response `404` (book not found):

```json
{
  "status": "fail",
  "message": "Buku tidak ditemukan"
}
```

---

### 4. Update a Book

**PUT** `/books/{bookId}`

Request Body:

```json
{
  "name": "Clean Code",
  "year": 2008,
  "author": "Robert C. Martin",
  "summary": "Updated summary",
  "publisher": "Prentice Hall",
  "pageCount": 431,
  "readPage": 200,
  "reading": true
}
```

Response `200`:

```json
{
  "status": "success",
  "message": "Buku berhasil diperbarui"
}
```

Response `404` (book not found):

```json
{
  "status": "fail",
  "message": "Gagal memperbarui buku. Id tidak ditemukan"
}
```

---

### 5. Delete a Book

**DELETE** `/books/{bookId}`

Response `200`:

```json
{
  "status": "success",
  "message": "Buku berhasil dihapus"
}
```

Response `404` (book not found):

```json
{
  "status": "fail",
  "message": "Buku gagal dihapus. Id tidak ditemukan"
}
```

---

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Hapi.js
- **Port**: 9000

---

## Scripts

| Script  | Command     | Description      |
| ------- | ----------- | ---------------- |
| `start` | `npm start` | Start the server |

---

## Submission Criteria

- [x] API can save a book
- [x] API can retrieve all books
- [x] API can retrieve book detail
- [x] API can update book data
- [x] API can delete a book
- [x] Server runs on port **9000**
- [x] Runner script named **start**

---

## Notes

- Data is stored **in-memory** (not persistent — data resets on server restart)
- `finished` is automatically set to `true` when `readPage === pageCount`
- `insertedAt` and `updatedAt` are auto-generated timestamps
