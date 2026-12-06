import express from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { upload } from '../middleware/upload.js';
import { math, submitMath, mathcbt, firstMath, secondMath, thirdMath, fourMath, fiveMath, sixMath, sevenMath, eightMath, nineMath, tenMath, elevenMath, twelveMath, thirteenMath, fourteenMath, fifteenMath, eighteenMath, sixteenMath, seventeenMath, nineteenMath, twentyMath } from '../controllers/mathControllers.js';

const router = express.Router();

router.get('/math', math);
router.post('/submit', submitMath);

router.get('/mathcbt', mathcbt);

router.get('/math/first', firstMath);
router.get('/math/second', secondMath);
router.get('/math/third', thirdMath);
router.get('/math/four', fourMath);
router.get('/math/five', fiveMath);
router.get('/math/six', sixMath);
router.get('/math/seven', sevenMath);
router.get('/math/eight', eightMath);
router.get('/math/nine', nineMath);
router.get('/math/ten', tenMath);
router.get('/math/eleven', elevenMath);
router.get('/math/twelve', twelveMath);
router.get('/math/thirteen', thirteenMath);
router.get('/math/fourteen', fourteenMath);
router.get('/math/fifteen', fifteenMath);
router.get('/math/sixteen', sixteenMath);
router.get('/math/seventeen', seventeenMath);
router.get('/math/eighteen', eighteenMath);
router.get('/math/nineteen', nineteenMath);
router.get('/math/twenty', twentyMath);

export default router;