import express from 'express';
import avisController from '../controllers/avis.controller.js';
import checkToken from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post('/', checkToken, avisController.create);

export default router