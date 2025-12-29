// client.js
const axios = require("axios");

// Task 10: Get all books
async function getAllBooks() {
  const res = await axios.get("http://localhost:3000/books");
  console.log(res.data);
}

// Task 11: Get book by ISBN (Promises)
function getBookByISBN(isbn) {
  axios.get(`http://localhost:3000/books/isbn/${isbn}`)
    .then(res => console.log(res.data));
}

// Task 12: Get books by author
async function getBooksByAuthor(author) {
  const res = await axios.get(`http://localhost:3000/books/author/${author}`);
  console.log(res.data);
}

// Task 13: Get books by title
async function getBooksByTitle(title) {
  const res = await axios.get(`http://localhost:3000/books/title/${title}`);
  console.log(res.data);
}

// Call functions
getAllBooks();
getBookByISBN("111");
getBooksByAuthor("Stuart Russell");
getBooksByTitle("Deep");
