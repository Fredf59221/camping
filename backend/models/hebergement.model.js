import Db from '../config/db.js';

async function getAll() {
    const [rows] = await Db.query("SELECT * FROM hebergement");
    return rows;
}
async function getById(id) {
    const [rows] = await Db.query(`SELECT hebergement.*,
       logement.nb_chambre, logement.nb_douche, logement.nb_wc,
       logement.climatisation, logement.tv, logement.surface_habitable,
       emplacement.electricite, emplacement.point_eau,
       emplacement.vidange_cc, emplacement.surface_terrain
FROM hebergement
LEFT JOIN logement ON logement.id_hebergement = hebergement.id_hebergement
LEFT JOIN emplacement ON emplacement.id_hebergement = hebergement.id_hebergement
WHERE hebergement.id_hebergement = ?`, [id]);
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
async function getAvis(id) {
    const[rows] = await Db.query(`SELECT avis.note, avis.commentaire, avis.date_avis
FROM avis
JOIN reservation ON avis.id_reservation = reservation.id_reservation
WHERE reservation.id_hebergement = ?
AND avis.est_valide = TRUE`, [id]);
return rows;
}




export default {
    getAll,
    getById,
    getPhotos, 
    getTarifs,
    getAvis
}