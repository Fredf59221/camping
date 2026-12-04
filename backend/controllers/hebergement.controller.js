import hebergementModel from "../models/hebergement.model.js";
async function getAll(req, res) {
    try {
        const hebergements = await hebergementModel.getAll();
        res.status(200).json(hebergements);
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Erreur lors de la récupération des hébergements"});
        
    }
    
}
async function getById(req, res) {
    const id = req.params.id;

    try {
        const hebergement = await hebergementModel.getById(id);
        if (!hebergement){
            return res.status(404).json({ error: "hébergement introuvable"});
        }
        const photos = await hebergementModel.getPhotos(id);
        hebergement.photos = photos;
        const tarifs = await hebergementModel.getTarifs(id);
        hebergement.tarifs = tarifs;
        res.status(200).json(hebergement);

    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Erreur lors de la récupération de l'hébergement"})
    }
}

export default {
    getAll,
    getById
}