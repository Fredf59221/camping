import express from 'express';
import authController from '../controllers/auth.controller.js';

const router = express.Router();

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Créer un compte client
 *     tags: [Authentification]
 *     
 *     requestBody:
 *       required: true
 *       
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, nom, prenom, mot_de_passe]
 *             properties:
 *               email:
 *                 type: string
 *                 example: "nouveau.client@mail.fr"
 *               nom:
 *                 type: string
 *                 example: "nouveau"
 *               prenom:
 *                 type: string
 *                 example: "client"
 *               mot_de_passe:
 *                 type: string
 *                 example: "test1234"
 *     responses:
 *       201:
 *         description: Compte créé
 *       400:
 *         description: Champs manquants 
 *       
 *       409:
 *         description: Cet email est déjà utilisé
 *       500:
 *        description:  Une erreur est survenue lors de l'inscription !
 */
router.post('/register', authController.register);
/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Se connecter et obtenir un token
 *     tags: [Authentification]
 *     
 *     requestBody:
 *       required: true
 *       
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, mot_de_passe]
 *             properties:
 *               email:
 *                 type: string
 *                 example: "nouveau.client@mail.fr"
 *               mot_de_passe:
 *                 type: string
 *                 example: "test1234"
 *     responses:
 *       200:
 *         description: Connexion réussie, renvoie le token
 *       400:
 *         description: Champs manquants 
 *       
 *       401:
 *         description: Email ou mot de passe incorrect
 *       500:
 *         description:  Une erreur est survenue lors de la connexion !
 */
router.post('/login', authController.login);



export default router;
    

