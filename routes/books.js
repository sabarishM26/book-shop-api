// routes/books.js
const express = require("express");
const router = express.Router();
const { books } = require("../data");

// Task 1: Get all books
router.get("/books", (req, res) => {
  res.json(books);
});

// Task 2: Get book by ISBN
router.get("/books/isbn/:isbn", (req, res) => {
  const book = books.find(b => b.isbn === req.params.isbn);
  res.json(book || "Book not found");
});

// Task 3: Get books by author
router.get("/books/author/:author", (req, res) => {
  res.json(books.filter(b => b.author === req.params.author));
});

// Task 4: Get books by title
router.get("/books/title/:title", (req, res) => {
  res.json(books.filter(b => b.title.includes(req.params.title)));
});

// Task 5: Get book reviews
router.get("/books/review/:isbn", (req, res) => {
  const book = books.find(b => b.isbn === req.params.isbn);
  res.json(book ? book.reviews : "Book not found");
});

// Task 8: Add / modify review
router.put("/books/review/:isbn", (req, res) => {
  const book = books.find(b => b.isbn === req.params.isbn);
  book.reviews[req.body.username] = req.body.review;
  res.send("Review added/updated");
});

// Task 9: Delete review
router.delete("/books/review/:isbn/:user", (req, res) => {
  const book = books.find(b => b.isbn === req.params.isbn);
  delete book.reviews[req.params.user];
  res.send("Review deleted");
});

module.exports = router;
