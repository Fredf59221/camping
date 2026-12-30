import express from 'express';
import compteController from '../controllers/compte.controller.js';
import checkToken from '../middlewares/auth.middleware.js';

const router = express.Router();

/**
 * @swagger
 * /comptes/moi:
 *   get:
 *     summary: Voir son profil (client connecté)
 *     tags: [Comptes]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Le profil (id_compte, nom, prenom, email, role, telephone), sans mot de passe
 *       401:
 *         description: Token manquant ou invalide
 *       404:
 *         description: Compte introuvable
 *       500:
 *         description: Erreur lors de la récupération du compte
 */
router.get('/moi', checkToken, compteController.getMe);

/**
 * @swagger
 * /comptes/moi:
 *   put:
 *     summary: Modifier son profil (le rôle et le mot de passe ne sont pas modifiables ici)
 *     tags: [Comptes]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nom, prenom, email]
 *             properties:
 *               nom:
 *                 type: string
 *                 example: "Martin"
 *               prenom:
 *                 type: string
 *                 example: "Julie"
 *               email:
 *                 type: string
 *                 example: "julie.martin@mail.fr"
 *               telephone:
 *                 type: string
 *                 example: "0601020304"
 *     responses:
 *       200:
 *         description: Profil mis à jour
 *       400:
 *         description: Champs manquants
 *       401:
 *         description: Token manquant ou invalide
 *       409:
 *         description: Email déjà utilisé par un autre compte
 *       500:
 *         description: Erreur lors de la modification du compte
 */
router.put('/moi', checkToken, compteController.update);

/**
 * @swagger
 * /comptes/moi/mot-de-passe:
 *   put:
 *     summary: Changer son mot de passe (l'ancien mot de passe est obligatoire)
 *     tags: [Comptes]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [ancien_mdp, nouveau_mdp]
 *             properties:
 *               ancien_mdp:
 *                 type: string
 *                 example: "test1234"
 *               nouveau_mdp:
 *                 type: string
 *                 description: 8 caractères minimum
 *                 example: "camping2027"
 *     responses:
 *       200:
 *         description: Mot de passe modifié
 *       400:
 *         description: Champs manquants ou mot de passe trop court
 *       401:
 *         description: Token manquant ou invalide, ou mot de passe actuel incorrect
 *       500:
 *         description: Erreur lors de la modification du mot de passe
 */
router.put('/moi/mot-de-passe', checkToken, compteController.updateMotDePasse);
/**
 * @swagger
 * /comptes/moi:
 *   delete:
 *     summary: Supprimer son compte (anonymisation des données personnelles)
 *     tags: [Comptes]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Compte supprimé (nom, prénom, email, téléphone et mot de passe effacés)
 *       401:
 *         description: Token manquant ou invalide
 *       404:
 *         description: Compte introuvable
 *       409:
 *         description: Le client a des réservations à venir, il doit les annuler d'abord
 *       500:
 *         description: Erreur lors de la suppression du compte
 */

router.delete('/moi', checkToken, compteController.supprimer);

export default router;
