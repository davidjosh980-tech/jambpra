import express from 'express';
import { home, about, services, adm, postAdm, fresher, bios } from '../controllers/appControllers.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

router.get('/', authMiddleware, home);
router.get('/study', authMiddleware, about);
router.get('/fresher', authMiddleware, fresher);

router.get('/bios', authMiddleware, bios);

router.get('/info', authMiddleware, services);
router.get('/adm', authMiddleware, upload, adm);
router.post('/adm', authMiddleware, postAdm);

export default router;