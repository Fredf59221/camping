import Db from '../config/db.js';

async function insert(compte) {
    const [inserted]= await Db.query("INSERT INTO compte(email, mot_de_passe, nom, prenom) VALUES (?,?,?,?)",
        [compte.email, compte.mot_de_passe, compte.nom, compte.prenom]);
        return inserted;
    
}
async function getByEmail(email) {
     const [rows] = await Db.query("SELECT id_compte, nom, prenom, telephone, mot_de_passe, role FROM compte WHERE email = ?", [email]);
    return rows[0];
    
}
async function getById(id_compte) {
    const [rows] = await Db.query("SELECT id_compte, nom, prenom, email, role, telephone FROM compte WHERE id_compte = ?", [id_compte]);
    return rows[0];
    
}
async function update(id_compte, compte) {
    const [result] = await Db.query("UPDATE compte SET nom = ?, prenom = ?, email = ?, telephone = ? WHERE id_compte = ?",[compte.nom, compte.prenom, compte.email, compte.telephone, id_compte]);
    return result;
    
}
async function getMotDePasse(id_compte) {
    const [rows]  = await Db.query("SELECT mot_de_passe FROM compte WHERE id_compte = ?",[id_compte]);
    return rows[0];
}
async function updateMotDePasse(id_compte, hash) {
    const [result] = await Db.query("UPDATE compte SET mot_de_passe = ? WHERE id_compte = ?",[hash, id_compte]);
    return result;
}
async function anonymiser(id_compte) {
    const [result] = await Db.query("UPDATE compte SET nom = 'Anonyme', prenom = 'Anonyme', email = CONCAT('supprime-', id_compte, '@anonyme.local'), telephone = NULL, mot_de_passe = 'compte supprime', secret_2fa = NULL WHERE id_compte = ?",[id_compte]);
    return result;
}

export default {
    insert,
    getByEmail,
    getById,
    update,
    getMotDePasse,
    updateMotDePasse,
    anonymiser
}
