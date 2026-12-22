import express from 'express';
import activiteController from '../controllers/activite.controller.js';

const router = express.Router();
/**
 * @swagger
 * /activites:
 *   get:
 *     summary: Liste de toutes les activités
 *     tags: [Activités]
 *     responses:
 *       200:
 *         description: La liste des activités
 *       500:
 *         description: Erreur serveur
 */
router.get('/', activiteController.getAll);
router.get('/', activiteController.getAll);

export default router