const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Serverless API Running");
});

app.get("/students", (req, res) => {
  res.json([
    { id: 1, name: "Rahul" },
    { id: 2, name: "Sneha" }
  ]);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});