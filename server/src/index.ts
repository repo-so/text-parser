import express from 'express';
import cors from 'cors';

import router from './routes/routes';

const app = express();
const port = 5000;

app.use(cors({
  origin: ['http://localhost:5173'],
  credentials: true
    }));   // Enable CORS for all origins

app.use(express.json());
app.use('/', router);

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
