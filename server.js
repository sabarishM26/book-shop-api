// server.js
const express = require("express");
const bodyParser = require("body-parser");

const bookRoutes = require("./routes/books");
const userRoutes = require("./routes/users");

const app = express();
app.use(bodyParser.json());

// Connect routes
app.use("/", bookRoutes);
app.use("/", userRoutes);

// Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
