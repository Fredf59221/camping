import express from 'express';
import compteController from '../controllers/compte.controller.js';
import checkToken from '../middlewares/auth.middleware.js';

const router = express.Router();

router.get('/moi', checkToken, compteController.getMe);
router.put('/moi', checkToken, compteController.update);
router.put('/moi/mot-de-passe', checkToken, compteController.updateMotDePasse);

export default router;
