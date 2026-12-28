import express from 'express';
import reservationController from '../controllers/reservation.controller.js';
import checkToken from '../middlewares/auth.middleware.js';
import isAdmin from '../middlewares/admin.middleware.js';
import activiteController from '../controllers/activite.controller.js';


const router = express.Router();

/**
 * @swagger
 * /reservations:
 *   post:
 *     summary: Créer une réservation (client connecté)
 *     tags: [Réservations]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [id_hebergement, debut_sejour, fin_sejour, nb_personne]
 *             properties:
 *               id_hebergement:
 *                 type: integer
 *                 example: 2
 *               debut_sejour:
 *                 type: string
 *                 format: date
 *                 example: "2027-09-10"
 *               fin_sejour:
 *                 type: string
 *                 format: date
 *                 example: "2027-09-15"
 *               nb_personne:
 *                 type: integer
 *                 example: 3
 *               animal_compagnie:
 *                 type: boolean
 *                 example: false
 *     responses:
 *       201:
 *         description: Réservation créée, renvoie son id et le prix du séjour
 *       400:
 *         description: Champs manquants, dates incohérentes, capacité dépassée, animaux non acceptés ou camping fermé à ces dates
 *       401:
 *         description: Token manquant ou invalide
 *       404:
 *         description: Hébergement introuvable
 *       409:
 *         description: Hébergement déjà réservé à ces dates
 *       500:
 *         description: Erreur lors de la réservation
 */
router.post('/', checkToken, reservationController.create);

/**
 * @swagger
 * /reservations/mes:
 *   get:
 *     summary: Liste des réservations du client connecté
 *     tags: [Réservations]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: La liste de mes réservations (tableau vide si aucune)
 *       401:
 *         description: Token manquant ou invalide
 *       500:
 *         description: Erreur lors de la récupération des réservations
 */
router.get('/mes', checkToken, reservationController.getMine);

/**
 * @swagger
 * /reservations:
 *   get:
 *     summary: Liste de toutes les réservations (admin)
 *     tags: [Réservations]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: La liste de toutes les réservations
 *       401:
 *         description: Token manquant ou invalide
 *       403:
 *         description: Accès réservé aux administrateurs
 *       500:
 *         description: Erreur lors de la récupération des réservations
 */
router.get('/', checkToken, isAdmin, reservationController.getAll);

/**
 * @swagger
 * /reservations/{id}/confirmer:
 *   put:
 *     summary: Confirmer une réservation (admin)
 *     tags: [Réservations]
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
 *         description: Réservation confirmée
 *       401:
 *         description: Token manquant ou invalide
 *       403:
 *         description: Accès réservé aux administrateurs
 *       404:
 *         description: Réservation introuvable
 *       500:
 *         description: Erreur lors de la confirmation de la réservation
 */
router.put('/:id/confirmer', checkToken, isAdmin, reservationController.confirm);

/**
 * @swagger
 * /reservations/{id}/annuler:
 *   put:
 *     summary: Annuler une de ses réservations (client connecté)
 *     tags: [Réservations]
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
 *         description: Réservation annulée
 *       401:
 *         description: Token manquant ou invalide
 *       404:
 *         description: Réservation introuvable (ou elle n'appartient pas au client connecté)
 *       500:
 *         description: Erreur lors de l'annulation de la réservation
 */
router.put('/:id/annuler', checkToken, reservationController.annul);

/**
 * @swagger
 * /reservations/{id}/activites:
 *   post:
 *     summary: Ajouter une activité à une de ses réservations (client connecté)
 *     tags: [Réservations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 2
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [id_activite, nb_participants]
 *             properties:
 *               id_activite:
 *                 type: integer
 *                 example: 6
 *               nb_participants:
 *                 type: integer
 *                 example: 4
 *     responses:
 *       201:
 *         description: Activité ajoutée à la réservation
 *       400:
 *         description: Champs manquants, nombre de participants invalide ou trop de participants
 *       401:
 *         description: Token manquant ou invalide
 *       404:
 *         description: Réservation introuvable (ou pas au client connecté) ou activité introuvable
 *       409:
 *         description: Activité déjà ajoutée à cette réservation
 *       500:
 *         description: Erreur serveur
 */
router.post('/:id/activites', checkToken, activiteController.addToReservation);

export default router;
