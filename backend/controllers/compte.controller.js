
import compteModel from "../models/compte.model.js";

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

export default {
    getMe,
    update
}

