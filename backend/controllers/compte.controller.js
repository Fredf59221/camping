
import compteModel from "../models/compte.model.js";

async function getMe(req, res) {
   const id_compte = req.user.id_compte;
    try {
        const compte = await compteModel.getById(id_compte);
      if(!compte) {
       return res.status(404).json ({error: 'Compte introuvable'});
       
      } 
         res.status(200).json(compte);
    } catch (error) {
        console.log(error);
        res.status(500).json ({error: 'Erreur lors de la recupération du compte'});
        
    }
    
}

export default {
    getMe
}