import express from 'express';
import hebergementController from '../controllers/hebergement.controller.js';

const router = express.Router();
router.get('/', hebergementController.getAll);
router.get('/:id', hebergementController.getById);
router.get('/:id/disponibilite', hebergementController.disponibilite);

export default router;