import { Router } from "express";

const homeRoute = Router(); 

homeRoute.get('/', (_, res)=>{
    res.json({msg:'Servidor levantado con typescript'})
});
export default homeRoute;