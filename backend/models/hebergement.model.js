import Db from '../config/db.js';

async function getAll() {
    const [rows] = await Db.query("SELECT * FROM hebergement");
    return rows;
}
async function getById(id) {
    const [rows] = await Db.query("SELECT * FROM hebergement WHERE id_hebergement =?", [id]);
    return rows[0]
}





export default {
    getAll,
    getById
}