import Db from '../config/db.js';

async function insert(avis) {
    const [inserted] = await Db.query(`
        INSERT INTO avis (note, commentaire, date_avis, id_reservation)
        VALUES (?, ?, CURDATE(), ?) 
        `, [avis.note, avis.commentaire, avis.id_reservation]);
        return inserted;
    
}
async function getByReservation(id_reservation) {
    const [rows] = await Db.query(`
        SELECT *
        FROM avis
        WHERE id_reservation = ?
        `, [id_reservation]);
        return rows[0];
    
}
async function valider(id_avis) {
    const [result] = await Db.query(`
        UPDATE avis
        SET est_valide = TRUE
        WHERE id_avis = ?`,[id_avis]);
        return result;
    
}
async function getEnAttente() {
    const [rows] = await Db.query("SELECT * FROM avis WHERE est_valide = FALSE");
    return rows;   
}
async function supprimer(id_avis) {
    const [result] = await Db.query("DELETE FROM avis WHERE id_avis = ? AND est_valide = FALSE", [id_avis]);
    return result;
    
}

export default {
    insert,
    getByReservation,
    valider, 
    getEnAttente,
    supprimer
}


