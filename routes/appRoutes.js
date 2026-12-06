import express from 'express';
import { home, about, services, adm, postAdm, fresher, bios } from '../controllers/appControllers.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

router.get('/', home);
router.get('/study', about);
router.get('/fresher', fresher);

router.get('/bios', bios);

router.get('/info', services);
router.get('/adm', upload, adm);
router.post('/adm', postAdm);

export default router;