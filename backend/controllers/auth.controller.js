import bcrypt from 'bcrypt';
import compteModel from '../models/compte.model.js';
import jwt from 'jsonwebtoken';

async function register(req, res) {

    
    const email = req.body.email;
    const nom = req.body.nom;
    const prenom = req.body.prenom;
    const mot_de_passe = req.body.mot_de_passe;
    if (!email || !nom || !prenom ||!mot_de_passe) {
        return res.status(400).json({ error: "Champs manquants" });
    }
    try {
        const compteExistant = await compteModel.getByEmail(email);
        if (compteExistant) {
        return res.status(409).json({ error: "Cet email est déjà utilisé" });
}
        const hash = bcrypt.hashSync(mot_de_passe, 10);
        const result = await compteModel.insert({  email: email, nom: nom, prenom: prenom, mot_de_passe: hash });
        res.status(201).json({ message: "Compte créé", id: result.insertId });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Une erreur est survenue lors de l'inscription !" });

    }

}
async function login(req, res) {
    const email = req.body.email;
    const mot_de_passe = req.body.mot_de_passe;
    if (!email || !mot_de_passe) {
        return res.status(400).json({ error: "Champs manquants" });
    }
    try {
        const compte = await compteModel.getByEmail(email);
        if (!compte) {
            return res.status(401).json({ error: "Email ou mot de passe incorrect" });
        }
        const isValid = bcrypt.compareSync(mot_de_passe, compte.mot_de_passe);
        if (!isValid) {
            return res.status(401).json({ error: "Email ou mot de passe incorrect" });
        }
        const payload = { id_compte: compte.id_compte,  role: compte.role};
        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.status(200).json({ message: "Connexion réussie", token, nom: compte.nom, prenom: compte.prenom, role: compte.role });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Une erreur est survenue lors de la connexion !" });
    }


}
export default {
    register,
    login
}

