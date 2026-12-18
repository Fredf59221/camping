import express from 'express';
import activiteController from '../controllers/activite.controller.js';

const router = express.Router();
router.get('/', activiteController.getAll);

export default router