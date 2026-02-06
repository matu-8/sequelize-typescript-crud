import { Sequelize } from "sequelize-typescript";
import { User } from "../schemas/user.schema.js";
import { Book } from "../schemas/book.schema.js";

//Archivo de configuracion y conexion de sequelize con proveedor de base de datos 
export const sequelize = new Sequelize({
    dialect: "sqlite",
    storage: "database.sqlite",
    models: [Book, User]
});