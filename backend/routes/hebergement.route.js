import express from 'express';
import hebergementController from '../controllers/hebergement.controller.js';

const router = express.Router();
router.get('/', hebergementController.getAll);
router.get('/:id', hebergementController.getById);

export default router;