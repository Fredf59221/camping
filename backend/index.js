import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connection from './config/db.js'; 
import authRoute from './routes/auth.route.js';
import hebergementRoute from './routes/hebergement.route.js';

// Charge .env 
dotenv.config();

const app = express();
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());
app.use("/auth", authRoute);
app.use("/hebergements", hebergementRoute);


app.get('/', (req, res) => {
    res.json({status : "OK"});
});
app.get('/test-bdd', async (req, res) => {
    const [rows] = await connection.query('SELECT nom FROM hebergement');
    res.json(rows);
});

app.listen(process.env.SERVER_PORT, () => {
    console.log("http://127.0.0.1:"+process.env.SERVER_PORT);
});
