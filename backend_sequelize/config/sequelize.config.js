const { Sequelize } = require("sequelize");
require("dotenv").config();

const variablesFaltantes = ['DB_NAME', 'DB_USER', 'DB_DIALECT']
    .filter((variable) => !process.env[variable]);

if (variablesFaltantes.length > 0) {
    throw new Error(`Faltan variables de conexión en backend_sequelize/.env: ${variablesFaltantes.join(', ')}`);
}

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASS,
    {
        host: process.env.DB_HOST,
        dialect: process.env.DB_DIALECT,
        port: Number(process.env.DB_PORT) || 3306
    }
);

module.exports = sequelize;
