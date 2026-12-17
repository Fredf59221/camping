import reservationModel from "../models/reservation.model.js";
import hebergementModel from "../models/hebergement.model.js";

async function create(req, res) {
    const debut_sejour = req.body.debut_sejour;
    const id_hebergement = req.body.id_hebergement;
    const fin_sejour = req.body.fin_sejour;
    const nb_personne = req.body.nb_personne;
    const animal_compagnie = req.body.animal_compagnie;
    if (!id_hebergement || !debut_sejour || !fin_sejour || !nb_personne) {
        return res.status(400).json({ error: "Champs manquants" })
    }
    if (fin_sejour <= debut_sejour) {
        return res.status(400).json({ error: "Dates incohérentes" });
    }
    try {
        const hebergement = await hebergementModel.getById(id_hebergement);
        if (!hebergement) {
            return res.status(404).json({ error: "hébergement introuvable" });
        }
        if (nb_personne > hebergement.capacite) {
            return res.status(400).json({ error: "Capacité dépassée" });
        }
        if (animal_compagnie && !hebergement.accepte_animaux) {
            return res.status(400).json({ error: "animaux non acceptes" });
        }
        const conflits = await reservationModel.findChevauchement(id_hebergement, debut_sejour, fin_sejour);
        if (conflits.length > 0) {
            return res.status(409).json({ error: "Hébergement déjà réservé à ces dates " });
        }
        const tarif = await reservationModel.getPrixNuit(id_hebergement, debut_sejour);
        if (!tarif) {
            return res.status(400).json({ error: "Camping fermé à ces dates" });
        }
        const nbNuits = (new Date(fin_sejour) - new Date(debut_sejour)) / (1000 * 60 * 60 * 24);
        const prix_sejour = (nbNuits * tarif.prix);
        const result = await reservationModel.insert({
            debut_sejour: debut_sejour,
            fin_sejour: fin_sejour,
            nb_personne: nb_personne,
            animal_compagnie: animal_compagnie || false,
            prix_sejour: prix_sejour,
            id_hebergement: id_hebergement,
            id_compte: req.user.id_compte
        });
        res.status(201).json({ message: "Réservation créée", id: result.insertId, prix_sejour: prix_sejour });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Erreur lors de la réservation" });

    }

}
async function getMine(req, res) {
    const id_compte = req.user.id_compte;
    try {const reservations = await reservationModel.getByCompte(id_compte);
        res.status(200).json(reservations);
        
    } catch (error) {
        console.log(error);
            res.status(500).json({error: "Erreur lors de la récupération des réservations"});
        
    }
}
async function getAll(req, res) {
    try {const reservations = await reservationModel.getAll();
        res.status(200).json(reservations);
        
        
    } catch (error) {
        console.log(error);
       res.status(500).json({error: "Erreur lors de la recuperation des reservations"});
    }
    
}
async function confirm(req, res) {
    const id_reservation = req.params.id;
    try {const result = await reservationModel.confirm(id_reservation);
        if (result.affectedRows === 0) {
            return res.status(404).json({error: "Reservation introuvable"});
        }
        res.status(200).json({message: "reservation confirmee"});
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Erreur lors de la confirmation de la reservation"});
        
    }
    
}
async function annul(req, res) {
    const id_reservation = req.params.id;
    const id_compte = req.user.id_compte;
    try {const result = await reservationModel.annul(id_reservation, id_compte);
        if (result.affectedRows ===0) {
            return res.status(404).json({error: "Réservation introuvable"});
        }
        res.status(200).json({message: "Réservation annulée"});
        
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Erreur lors de l'annulation de la réservation"});
    }
    
}

export default {
    create,
    getMine,
    getAll,
    confirm,
    annul
 };