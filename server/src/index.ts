import express from 'express';
import cors from 'cors';

const app = express();
const port = 5000;

// Middleware for CORS
app.use(cors({
  origin: ['http://localhost:5173'],
  credentials: true
}));

// Middleware to parse JSON requests
app.use(express.json());

// Define the first GET route
app.get('/first', (req, res) => {
  res.json({
    message: 'This is the first GET route!',
  });
});

// Define the second GET route
app.get('/second', (req, res) => {
  res.json({
    message: 'This is the second GET route!',
  });
});


app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
