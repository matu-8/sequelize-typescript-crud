//Archivo de configuracion y ejecucion de servidor con base de datos

import express from "express";
import 'dotenv/config'
import { sequelize } from "./database.js";
import homeRoute from "../routes/home.route.js";

const app = express();
const port = process.env.PORT || 3000; // o usa el primero o usa el segundo valor para el puerto.

app.use('/', homeRoute)

 export const connection = async () => {
    try {
        //sincronizacion y autenticacion de base de datos
        sequelize.sync({alter:true});
        console.log('>>> Sychronized database')

        //Levanto servidor
        app.listen(port, ()=>{
            console.log(`server is running in http://localhost:${port}`)
        });

    } catch (error) {
        console.log(error)
    }
};