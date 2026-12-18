import activiteModel from "../models/activite.model.js";

async function getAll(req, res) {
   try {
     const activites = await activiteModel.getAll();
     res.status(200).json(activites);

   } catch (error) {
    console.log(error);
    res.status(500).json({error: "Erreur lors de la récupération des activités"});
   }

    
}

export default {
    getAll
}