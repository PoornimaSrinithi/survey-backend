const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

const filePath = path.join(__dirname, "data.json");

// Helper: Read file
const readData = () => {
  try {
    const data = fs.readFileSync(filePath);
    return JSON.parse(data);
  } catch {
    return [];
  }
};

// Helper: Write file
const writeData = (data) => {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};

// POST: Save survey
app.post("/submit", (req, res) => {
  const surveys = readData();

  const newEntry = {
    id: Date.now(),
    ...req.body
  };

  surveys.push(newEntry);

  writeData(surveys);

  res.json({ message: "Saved permanently" });
});

// GET: Fetch all surveys
app.get("/responses", (req, res) => {
  const surveys = readData();
  res.json(surveys);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});