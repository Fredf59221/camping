import Db from '../config/db.js';

async function getAll() {
    const [rows] = await Db.query(`
        SELECT *
        FROM activite`);
        return rows;
    }
    async function getById(id_activite) {
        const [rows] = await Db.query(`
            SELECT *
            FROM activite
            WHERE id_activite = ?`, [id_activite]);
            return rows[0];
        
    }
    async function getInclus(id_reservation, id_activite) {
        const [rows] = await Db.query(`
            SELECT *
            FROM inclus
            WHERE id_reservation = ?
            AND id_activite = ?`, [id_reservation, id_activite]);
            return rows[0];
        
    }
    async function addToReservation(inclus) {
        const [inserted] = await Db.query(`
            INSERT INTO inclus (id_reservation, id_activite, nb_participants)
            VALUES (?, ?, ?)
            `, [inclus.id_reservation, inclus.id_activite, inclus.nb_participants]);
            return inserted;
        
    }


    


export default {
    getAll,
    getById,
    getInclus,
    addToReservation
}