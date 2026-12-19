import express from 'express';
import compteController from '../controllers/compte.controller.js';
import checkToken from '../middlewares/auth.middleware.js';

const router = express.Router();

router.get('/moi', checkToken, compteController.getMe);

export default router;
