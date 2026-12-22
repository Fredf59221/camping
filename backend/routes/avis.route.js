import express from 'express';
import avisController from '../controllers/avis.controller.js';
import checkToken from '../middlewares/auth.middleware.js';
import isAdmin from '../middlewares/admin.middleware.js';

const router = express.Router();

/**
 * @swagger
 * /avis:
 *   post:
 *     summary: Poster un avis sur une de ses réservations
 *     tags: [Avis]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [note, commentaire, id_reservation]
 *             properties:
 *               note:
 *                 type: integer
 *                 example: 5
 *               commentaire:
 *                 type: string
 *                 example: "Super séjour"
 *               id_reservation:
 *                 type: integer
 *                 example: 2
 *     responses:
 *       201:
 *         description: Avis enregistré, en attente de validation
 *       400:
 *         description: Champs manquants ou note invalide
 *       401:
 *         description: Token manquant ou invalide
 *       404:
 *         description: Réservation introuvable
 *       409:
 *         description: Avis déjà déposé
 */
router.post('/', checkToken, avisController.create);
router .put('/:id/valider',checkToken, isAdmin, avisController.valider);

export default router