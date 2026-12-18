import Db from '../config/db.js';

async function getAll() {
    const [rows] = await Db.query(`
        SELECT *
        FROM activite`);
        return rows;
    }


export default {
    getAll
}