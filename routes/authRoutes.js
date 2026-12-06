import express from 'express';
import { reg, log } from '../controllers/authControllers.js';
import { register, login } from '../controllers/authControllers.js';

const router = express.Router();

router.get('/reg', reg);
router.get('/log', log);

router.post('/register', register);
router.post('/login', login);

export default router;