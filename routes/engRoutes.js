import express from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { eng, engcbt, submitEng } from '../controllers/engControllers.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

router.get('/eng', eng);

router.get('/engcbt', authMiddleware, engcbt);
router.post('/submit', submitEng);

export default router;