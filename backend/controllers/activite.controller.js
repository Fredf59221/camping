import activiteModel from "../models/activite.model.js";
import reservationModel from '../models/reservation.model.js';

async function getAll(req, res) {
    try {
        const activites = await activiteModel.getAll();
        res.status(200).json(activites);

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Erreur lors de la récupération des activités" });
    }

}
async function addToReservation(req, res) {
    const id_reservation = req.params.id;
    const id_activite = req.body.id_activite;
    const nb_participants = req.body.nb_participants;
    const id_compte = req.user.id_compte;
    if (!id_activite || !nb_participants) {
        return res.status(400).json({ error: "Champs manquants" });
    }
    if (nb_participants < 1) {
        return res.status(400).json({ error: 'Nombre de participants invalide' });
    }
    try {
        const reservation = await reservationModel.getByIdAndCompte(id_reservation, id_compte);
        if (!reservation) {
            return res.status(404).json({ error: 'Réservation introuvable' });
        }
        const activite = await activiteModel.getById(id_activite);
        if (!activite) {
            return res.status(404).json({ error: 'Activité introuvable' });
        }
        if (nb_participants > activite.nb_maxi_participants) {
            return res.status(400).json({ error: 'Trop de participants' });
        }
        const dejaInclus = await activiteModel.getInclus(id_reservation, id_activite);
        if (dejaInclus) {
            return res.status(409).json({ error: 'Activité déjà ajoutée' });
        }
        await activiteModel.addToReservation({ id_reservation, id_activite, nb_participants });
        res.status(201).json({ message: "Activité ajoutée à la réservation" });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Erreur lors de la réservation" });
    }


}


export default {
    getAll,
    addToReservation
}