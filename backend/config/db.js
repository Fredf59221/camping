import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

// Charge .env avant de lire process.env.DB_HOST, etc.
dotenv.config()


const connection = await mysql.createConnection({
    host: process.env.DB_HOST,        
    user: process.env.DB_USER,        
    password: process.env.DB_PASSWORD, 
    port: process.env.DB_PORT,         
    database: process.env.DB_NAME, 
    allowPublicKeyRetrieval: true,
    dateStrings: true,
    decimalNumbers: true
         
})


export default connection;
