import hebergementModel from "../models/hebergement.model.js";
import reservationModel from "../models/reservation.model.js";

async function getAll(req, res) {
    try {
        const hebergements = await hebergementModel.getAll();
        for (const hebergement of hebergements) {
            const photos = await hebergementModel.getPhotos(hebergement.id_hebergement);
            hebergement.photos = photos;
            const tarifs = await hebergementModel.getTarifs(hebergement.id_hebergement);
            hebergement.tarifs = tarifs;
        }
        res.status(200).json(hebergements);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Erreur lors de la récupération des hébergements" });

    }

}
async function getById(req, res) {
    const id = req.params.id;

    try {
        const hebergement = await hebergementModel.getById(id);
        if (!hebergement) {
            return res.status(404).json({ error: "hébergement introuvable" });
        }
        const photos = await hebergementModel.getPhotos(id);
        hebergement.photos = photos;
        const tarifs = await hebergementModel.getTarifs(id);
        hebergement.tarifs = tarifs;
        const avis = await hebergementModel.getAvis(id);
        hebergement.avis = avis;
        res.status(200).json(hebergement);


    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Erreur lors de la récupération de l'hébergement" })
    }
}
async function disponibilite(req, res) {
    const id_hebergement = req.params.id;
    const debut = req.query.debut;
    const fin = req.query.fin;
    if (!debut || !fin) {
        return res.status(400).json({ error: "Dates manquantes" });
    }
    if (new Date(debut) >= new Date(fin)) {
        return res.status(400).json({ error: "Dates invalides" });
    }
    try {
        const hebergement = await hebergementModel.getById(id_hebergement);
        if (!hebergement) {
            return res.status(404).json({ error: "hébergement introuvable" });
        }
        const conflits = await reservationModel.findChevauchement(id_hebergement, debut, fin);
        res.status(200).json({ disponible: conflits.length === 0 });
    } catch (error) {
        console.log(error);
        res.status(500).json({error: 'Erreur lors de la récupération de la disponibilité'});

    }

}

export default {
    getAll,
    getById,
    disponibilite
}