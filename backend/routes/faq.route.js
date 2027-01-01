import express from 'express';
import faqController from '../controllers/faq.controller.js';

const router = express.Router();
/**
 * @swagger
 * /faq:
 *   get:
 *     summary: Liste des questions fréquentes
 *     tags: [FAQ]
 *     responses:
 *       200:
 *         description: La liste des questions et de leurs réponses
 *       500:
 *         description: Erreur lors de la récupération de la FAQ
 */
router.get('/', faqController.getAll);

export default router