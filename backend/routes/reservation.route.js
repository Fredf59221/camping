import express from 'express';
import reservationController from '../controllers/reservation.controller.js';
import checkToken from '../middlewares/auth.middleware.js';

const router = express.Router();
router.post('/', checkToken, reservationController.create);

export default router;