import express from 'express';
import avisController from '../controllers/avis.controller.js';
import checkToken from '../middlewares/auth.middleware.js';
import isAdmin from '../middlewares/admin.middleware.js';

const router = express.Router();

router.post('/', checkToken, avisController.create);
router .put('/:id/valider',checkToken, isAdmin, avisController.valider);

export default router