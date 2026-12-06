import express from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { phycbt, submit, physics, first, second, third, four, five, six, seven, eight, nine, ten, eleven, twelve, thirteen, fourteen, fiveteen, score } from '../controllers/phyControllers.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

router.get('/phy/first', first);
router.get('/phy/second', second);
router.get('/phy/third', third);
router.get('/phy/four', four);
router.get('/phy/five', five);
router.get('/phy/six', six);
router.get('/phy/seven', seven);
router.get('/phy/eight', eight);
router.get('/phy/nine', nine);
router.get('/phy/ten', ten);
router.get('/phy/eleven', eleven);
router.get('/phy/twelve', twelve);
router.get('/phy/thirteen', thirteen);
router.get('/phy/fourteen', fourteen);
router.get('/phy/fiveteen', fiveteen);

router.get('/phy', physics);

router.get('/phycbt', authMiddleware, phycbt);
router.get('/score', score);
router.post('/submit', submit);

export default router;