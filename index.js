require("dotenv").config();
const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Hello world");
});

app.get("/joy", (req, res) => {
  res.send("Joy Ghosh Sourjo");
});

app.get("/login", (req, res) => {
  res.send("<h4>Please log in</h4>");
});

app.listen(port, () => {
  console.log(`server is running on ${port}`);
});
