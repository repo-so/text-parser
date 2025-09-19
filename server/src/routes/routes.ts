import { Router} from 'express';
import type { Request, Response } from 'express';

const router = Router();

// Define a GET route
router.get('/', (req: Request, res: Response) => {
  res.send('Hello from Express with TypeScript and Routes!');
});


export default router;
