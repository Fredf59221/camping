import Db from '../config/db.js';

async function getAll() {
    const [rows] = await Db.query("SELECT * FROM hebergement");
    return rows;
}
async function getById(id) {
    const [rows] = await Db.query("SELECT * FROM hebergement WHERE id_hebergement =?", [id]);
    return rows[0];
}
async function getPhotos(id) {
    const [rows] = await Db.query("SELECT * FROM photo WHERE id_hebergement = ?", [id]);
    return rows;
}
async function getTarifs(id) {
    const [rows] = await Db.query("SELECT saison.nom, saison.date_debut, saison.date_fin, coute.prix FROM coute JOIN saison ON coute.id_saison = saison.id_saison WHERE coute.id_hebergement = ?", [id]);
    return rows;
}





export default {
    getAll,
    getById,
    getPhotos, 
    getTarifs
}