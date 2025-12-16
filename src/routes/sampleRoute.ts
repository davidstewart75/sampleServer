import express from 'express';

import type { Request, Response } from 'express';
import { getSampleData, setSampleData } from '../db/database';
import { validateRequest } from '../middleware/validation';
import { emptyObject, sampleUpdateSchema } from './validation';

const router = express.Router();

router.get('/:id', validateRequest(emptyObject), (req: Request, res: Response) => {
    const userId = parseInt(req.params.id, 10);
    try {
        const sampleData = getSampleData(userId);
        res.json(sampleData);
    } catch (error) {
        return res.status(404).json({ message: 'User not found' });
    }
});

// , validateRequest(sampleUpdateSchema)
router.post('/updateUser', (req: Request, res: Response) => {
    const sampleData = setSampleData(req.body);
    res.json(sampleData);
});


export default router;


