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
 *         description: Vous pourrez laisser un avis après votre séjour
 *       401:
 *         description: Token manquant ou invalide
 *       404:
 *         description: Réservation introuvable
 *       409:
 *         description: Avis déjà déposé
 */
router.post('/', checkToken, avisController.create);

/**
 * @swagger
 * /avis/{id}/valider:
 *   put:
 *     summary: Valider un avis pour qu'il s'affiche sur le site (admin)
 *     tags: [Avis]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 2
 *     responses:
 *       200:
 *         description: Avis validé
 *       401:
 *         description: Token manquant ou invalide
 *       403:
 *         description: Accès réservé aux administrateurs
 *       404:
 *         description: Avis introuvable
 *       500:
 *         description: Erreur lors de la validation de l'avis
 */
router.put('/:id/valider', checkToken, isAdmin, avisController.valider);
/**
 * @swagger
 * /avis/en-attente:
 *   get:
 *     summary: Avis en attente(admin)
 *     tags: [Avis]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Avis en attente
 *       401:
 *         description: Token manquant ou invalide
 *       403:
 *         description: Accès réservé aux administrateurs      
 *       500:
 *         description: Erreur lors de la récupération des avis en attente
 */
router.get('/en-attente', checkToken, isAdmin, avisController.getEnAttente);
/**
 * @swagger
 * /avis/{id}:
 *   delete:
 *     summary: Refuser et supprimer un avis en attente (admin)
 *     tags: [Avis]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 2
 *     responses:
 *       200:
 *         description: Avis refusé et supprimer
 *       401:
 *         description: Token manquant ou invalide
 *       403:
 *         description: Accès réservé aux administrateurs
 *       404:
 *         description: Avis introuvable ou déjà validé
 *       500:
 *         description: Erreur lors de la suppression de l'avis
 */
router.delete('/:id', checkToken, isAdmin, avisController.supprimer);

export default router;
