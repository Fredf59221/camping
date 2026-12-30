import Db from '../config/db.js';
async function findChevauchement(id_hebergement, debut, fin) {
const [rows] = await Db.query(`
    SELECT * FROM reservation
    WHERE id_hebergement = ?
        AND debut_sejour < ?
        AND fin_sejour > ?
        AND etat_reservation != 'annulee'
        `, [id_hebergement, fin, debut]);
        return rows;
}
async function getPrixNuit(id_hebergement, date) {
    const [rows] = await Db.query(`
        SELECT coute.prix
        FROM coute
        JOIN saison ON coute.id_saison = saison.id_saison
        WHERE coute.id_hebergement = ?
        AND saison.date_debut <= ?
        AND saison.date_fin >= ?
    `, [id_hebergement, date, date]);
    return rows[0];
}
async function insert(reservation) {
    const [inserted] = await Db.query(`
        INSERT INTO reservation
        (debut_sejour, fin_sejour, nb_personne, animal_compagnie, date_reservation, prix_sejour, id_hebergement, id_compte)
        VALUES (?, ?, ?, ?, NOW(), ?, ?, ?)
    `, [reservation.debut_sejour, reservation.fin_sejour, reservation.nb_personne, reservation.animal_compagnie,
        reservation.prix_sejour, reservation.id_hebergement, reservation.id_compte]);
    return inserted;
}
async function getByCompte(id_compte) {
    const [rows] = await Db.query(`
        SELECT * 
        FROM reservation
        WHERE id_compte = ?`,[id_compte]);
        return rows;
}
async function getAll() {
    const[rows] = await Db.query(`
        SELECT *
        FROM reservation`);
        return rows;
}
async function confirm(id_reservation) {
    const [result] = await Db.query(`
        UPDATE reservation
        SET etat_reservation = 'confirmee'
        WHERE id_reservation = ?`,[id_reservation]);
        return result;
    
}
async function annul(id_reservation, id_compte) {
    const [result] = await Db.query(`
        UPDATE reservation
        SET etat_reservation = 'annulee'
        WHERE id_reservation = ?
        AND id_compte = ?`,[id_reservation, id_compte]);
        return result;
    
}
async function getByIdAndCompte(id_reservation, id_compte) {
    const [rows] = await Db.query(`
        SELECT *
        FROM reservation
        WHERE id_reservation = ?
        AND id_compte = ?`,[id_reservation, id_compte]);
        return rows[0];
}
async function getAVenir(id_compte) {
    const [rows] = await Db.query(`
        SELECT id_reservation
        FROM reservation
        WHERE id_compte = ?
        AND etat_reservation != 'annulee'
        AND fin_sejour >= CURDATE()`,[id_compte]);
        return rows;
    
}

export default {
    findChevauchement,
    getPrixNuit,
    insert,
    getByCompte,
    getAll,
    confirm,
    annul,
    getByIdAndCompte, 
    getAVenir
}
