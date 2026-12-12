import { Dialect, Sequelize } from "sequelize";
import config from "./config";

export const sequelize = new Sequelize({
    host: config.db.hostname,
    port: config.db.port,
    database: config.db.database,
    username: config.db.username,
    password: config.db.password,
    dialect: config.db.driver as Dialect,
    storage: config.db.database,
    pool: {
      max: config.db.pool.max,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
})