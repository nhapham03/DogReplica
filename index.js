import express from "express";
import dogFacts from "./dog_facts.js";

const app = express();
const PORT = process.env.PORT || 3000;

// Root route
app.get("/", (req, res) => {
  res.send("🐶 Dog Facts API is running");
});

// GET /facts
app.get("/facts", (req, res) => {
  const { number } = req.query;

  // If number is provided
  if (number !== undefined) {
    const parsedNumber = parseInt(number);

    // Error handling
    if (isNaN(parsedNumber) || parsedNumber < 1) {
      return res.status(400).json({
        success: false,
        message: "Query parameter 'number' must be a positive integer",
      });
    }

    return res.json({
      success: true,
      facts: dogFacts.slice(0, parsedNumber),
    });
  }

  // If number is NOT provided → return all facts
  res.json({
    success: true,
    facts: dogFacts,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
