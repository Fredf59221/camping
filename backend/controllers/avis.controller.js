import avisModel from '../models/avis.model.js';
import reservationModel from '../models/reservation.model.js';

async function create(req, res) {
    const note = req.body.note;
    const commentaire = req.body.commentaire;
    const id_reservation = req.body.id_reservation;
    const id_compte = req.user.id_compte;
    if (!note || !commentaire || !id_reservation) {
        return res.status(400).json({error: "Champs manquant"});
    }
    if(note < 1 || note > 5) {
         return res.status(400).json({error: "Note invalide"});
    }
    
    try {const reservation = await reservationModel.getByIdAndCompte(id_reservation, id_compte);
        if(!reservation) {
            return res.status(404).json({error: "Aucune réservation trouvée"});
        }
        if (new Date(reservation.fin_sejour) > new Date()) {
            return res.status(400).json({error: "Vous pourrez laisser un avis après votre séjour"})
        }
        const avisExistant = await avisModel.getByReservation(id_reservation);
        if(avisExistant) {
            return res.status(409).json({error: "Avis déjà déposé"});
        }
        const result = await avisModel.insert({ note, commentaire, id_reservation });
        res.status(201).json({ message: "Avis enregistré, en attente de validation", id: result.insertId });
    } catch (error) {
        console.log(error);
         res.status(500).json({error: "Erreur lors de l'enregistrement de l'avis"});
    }
}
async function valider(req, res) {
    const id_avis = req.params.id;
    try {const result = await avisModel.valider(id_avis);
        if (result.affectedRows === 0) {
            return res.status(404).json({error: "Avis introuvable"});
        }
        res.status(200).json({message: "Avis validé"});
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Erreur lors de la validation de l'avis"});
    }

    
}
async function getEnAttente(req, res) {
    try {
        const avis = await avisModel.getEnAttente();
        res.status(200).json(avis);
        
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Erreur lors de la récupération des avis en attente"});
        
    }
    
}
async function supprimer(req,res) {
     const id_avis = req.params.id;
    try {const result = await avisModel.supprimer(id_avis);
        if (result.affectedRows === 0) {
            return res.status(404).json({error: "Avis introuvable ou déjà validé"});
        }
        res.status(200).json({message: "Avis refusé et supprimer"});
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Erreur lors de la suppression de l'avis"});
    }
}



export default {
    create,
    valider,
    getEnAttente,
    supprimer
}


