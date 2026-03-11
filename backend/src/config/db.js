import { Sequelize } from "sequelize";

const db = new Sequelize('db_paginate', 'root', '', {
    host: "localhost",
    dialect: "mysql"
});

export default db;