import express from 'express';
import hebergementController from '../controllers/hebergement.controller.js';

const router = express.Router();
/**
 * @swagger
 * /hebergements:
 *   get:
 *     summary: Liste de tous les hebergements
 *     tags: [Hébergements]
 *     responses:
 *       200:
 *         description: La liste des hébergements
 *       500:
 *         description: Erreur serveur
 */
router.get('/', hebergementController.getAll);
/**
 * @swagger
 * /hebergements/{id}:
 *   get:
 *     summary: Fiche détaillée d'un hébergement
 *     tags: [Hébergements]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *       
 *     responses:
 *       200:
 *         description: La fiche de l'hébergement, avec ses photos, ses tarifs et ses avis validés
 *       
 *       404:
 *         description: Hébergement introuvable
 *       500:
 *         description: Erreur lors de la récupération de l'hébergement
 */
router.get('/:id', hebergementController.getById);
/**
 * @swagger
 * /hebergements/{id}/disponibilite:
 *   get:
 *     summary: Vérifie si un hébergement est libre entre deux dates
 *     tags: [Hébergements]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *       - in: query
 *         name: debut
 *         required: true
 *         schema:
 *           type: string
 *         example: "2027-07-10"
 *       - in: query
 *         name: fin
 *         required: true
 *         schema:
 *           type: string
 *         example: "2027-07-15"
 *     responses:
 *       200:
 *         description: "{ disponible: true } ou { disponible: false }"
 *       400:
 *         description: Dates manquantes ou invalides
 *       404:
 *         description: Hébergement introuvable
 */
router.get('/:id/disponibilite', hebergementController.disponibilite);

export default router;