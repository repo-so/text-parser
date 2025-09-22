import express from 'express';
import cors from 'cors';

import nlp from "compromise";

const app = express();
const port = 5000;

// Middleware for CORS
app.use(cors({
  origin: ['http://localhost:5173'],
  credentials: true
}));
app.use(express.json());

// Define the first GET route
app.get('/first', (req, res) => {
  res.json({
    message: 'This is the first GET route!',
  });
});

app.get("/analyze", (req, res) => {
  const { text } = req.query;

  if (!text || typeof text !== "string") {
    return res.status(400).json({ error: "Text query param required" });
  }

  const doc = nlp(text);

  const result = {
    names: doc.people().out("array"),
    verbs: doc.verbs().out("array"),
    places: doc.places().out("array"),
    numbers: doc.numbers().out("array"),
  };

  res.json({ text, result });
});


app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
