import express from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { chem, firstChem, secondChem, fourChem, fiveChem, sixChem, sevenChem, eightChem, nineChem, tenChem, elevenChem, twelveChem, thirteenChem, fourteenChem, fifteenChem, sixteenChem, seventeenChem, eighteenChem, thirdChem, submitChem, chemcbt } from '../controllers/chemControllers.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

router.get('/chem/first', firstChem);
router.get('/chem/second', secondChem);
router.get('/chem/third', thirdChem);
router.get('/chem/four', fourChem);
router.get('/chem/five', fiveChem);
router.get('/chem/six', sixChem);
router.get('/chem/seven', sevenChem);
router.get('/chem/eight', eightChem);
router.get('/chem/nine', nineChem);
router.get('/chem/ten', tenChem);
router.get('/chem/eleven', elevenChem);
router.get('/chem/twelve', twelveChem);
router.get('/chem/thirteen', thirteenChem);
router.get('/chem/fourteen', fourteenChem);
router.get('/chem/fifteen', fifteenChem);
router.get('/chem/sixteen', sixteenChem);
router.get('/chem/seventeen', seventeenChem);
router.get('/chem/eighteen', eighteenChem);

router.get('/chem', chem);

router.get('/chemcbt', authMiddleware, chemcbt);
router.post('/submit', submitChem);

export default router;