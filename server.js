// server.js
const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// In-memory array to store books
let books = [];

// POST route to add a book
app.post('/books', (req, res) => {
  const { bookno, title, price } = req.body;

  if (!bookno || !title || !price) {
    return res.status(400).json({ message: 'bookno, title, and price are required' });
  }

  const newBook = { bookno, title, price };
  books.push(newBook);

  res.status(201).json({ message: 'Book added successfully', book: newBook });
});

// GET route to return all books
app.get('/books', (req, res) => {
  res.json(books);
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
