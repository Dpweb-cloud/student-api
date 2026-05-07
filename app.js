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

app.get("/attendance", (req, res) => {
  res.json([
    { id: 1, name: "Rahul", status: "Present", present: true },
    { id: 2, name: "Sneha", status: "Absent", present: false }
  ]);
});



const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});