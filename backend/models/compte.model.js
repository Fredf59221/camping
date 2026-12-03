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


export default {
    insert,
    getByEmail
}
