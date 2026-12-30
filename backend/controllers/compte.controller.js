import bcrypt from 'bcrypt';
import compteModel from "../models/compte.model.js";
import reservationModel from '../models/reservation.model.js';


async function getMe(req, res) {
    const id_compte = req.user.id_compte;
    try {
        const compte = await compteModel.getById(id_compte);
        if (!compte) {
            return res.status(404).json({ error: 'Compte introuvable' });

        }
        res.status(200).json(compte);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Erreur lors de la recupération du compte' });

    }

}
async function update(req, res) {
    const id_compte = req.user.id_compte;
    const nom = req.body.nom;
    const prenom = req.body.prenom;
    const email = req.body.email;
    const telephone = req.body.telephone;
    if (!nom || !prenom || !email) {
        return res.status(400).json({ error: "Champs manquants" });
    }
    try {

        const existant = await compteModel.getByEmail(email);
        if (existant && existant.id_compte !== id_compte) {
            return res.status(409).json({ error: "Email déjà utilisé" });
        }
        await compteModel.update(id_compte, { nom, prenom, email, telephone });
        res.status(200).json({ message: "Profil mis à jour" });
    }
     catch (error) {
    console.log(error);
    res.status(500).json({ error: 'Erreur lors de la modification du compte' });

}
    
}
async function updateMotDePasse(req,res) {
    const id_compte = req.user.id_compte;
    const ancien_mdp = req.body.ancien_mdp;
    const nouveau_mdp = req.body.nouveau_mdp;
    if (!ancien_mdp || !nouveau_mdp) {
        return res.status(400).json({error: "Champs manquants"});
    }
    if (nouveau_mdp.length < 8 ) {
        return res.status(400).json({error: "Mot de passe trop court"});
    }
    try {
        const compte = await compteModel.getMotDePasse(id_compte);
        if (!bcrypt.compareSync(ancien_mdp, compte.mot_de_passe)) {
    return res.status(401).json({ error: "Mot de passe actuel incorrect" });
}
        const hash = bcrypt.hashSync(nouveau_mdp, 10);
        await compteModel.updateMotDePasse(id_compte, hash);
        res.status(200).json({message: "Mot de passe modifié"});
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Erreur lors de la modification du mot de passe' });
    }
}
async function supprimer(req, res) {
    const id_compte = req.user.id_compte;
    try {
        const aVenir = await reservationModel.getAVenir(id_compte);
        if (aVenir.length > 0) {
    return res.status(409).json({ error: "Vous avez des réservations à venir : annulez-les avant de supprimer votre compte" });
}
    const result = await compteModel.anonymiser(id_compte);
    if (result.affectedRows === 0) {
        return res.status(404).json({error: "Compte introuvable"});
    }
    res.status(200).json({ message: "Compte supprimé" });

        
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Erreur lors de la suppression du compte"});
        
    }
    
}

export default {
    getMe,
    update,
    updateMotDePasse,
    supprimer
}

