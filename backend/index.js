import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connection from './config/db.js'; 
import authRoute from './routes/auth.route.js';
import hebergementRoute from './routes/hebergement.route.js';
import checkToken from './middlewares/auth.middleware.js';
import isAdmin from './middlewares/admin.middleware.js';
import reservationRoute from './routes/reservation.route.js';
import avisRoute from './routes/avis.route.js';
import activiteRoute from './routes/activite.route.js';
import compteRoute from './routes/compte.route.js';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './config/swagger.js';
import faqRoute from './routes/faq.route.js';


// Charge .env 
dotenv.config();

const app = express();
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());
app.use("/auth", authRoute);
app.use("/hebergements", hebergementRoute);
app.use("/reservations", reservationRoute);
app.use("/avis", avisRoute);
app.use("/activites", activiteRoute);
app.use("/comptes", compteRoute);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/faq", faqRoute);


app.get('/', (req, res) => {
    res.json({status : "OK"});
});
app.get('/test-bdd', async (req, res) => {
    const [rows] = await connection.query('SELECT nom FROM hebergement');
    res.json(rows);
});app.get('/test-admin', checkToken, isAdmin, (req, res) => {
    res.json({ message: "Bienvenue dans l'espace admin", user: req.user });
});

app.listen(process.env.SERVER_PORT, () => {
    console.log("http://127.0.0.1:"+process.env.SERVER_PORT);
});
