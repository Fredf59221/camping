import express from 'express';
import reservationController from '../controllers/reservation.controller.js';
import checkToken from '../middlewares/auth.middleware.js';
import isAdmin from '../middlewares/admin.middleware.js';
import activiteController from '../controllers/activite.controller.js';


const router = express.Router();
router.post('/', checkToken, reservationController.create);
router.get('/mes', checkToken, reservationController.getMine);
router.get('/', checkToken, isAdmin, reservationController.getAll);
router.put('/:id/confirmer', checkToken, isAdmin, reservationController.confirm);
router.put('/:id/annuler', checkToken, reservationController.annul);
router.post('/:id/activites', checkToken,activiteController.addToReservation);

export default router;