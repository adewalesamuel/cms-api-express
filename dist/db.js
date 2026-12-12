"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sequelize = void 0;
const sequelize_1 = require("sequelize");
const config_1 = __importDefault(require("./config"));
exports.sequelize = new sequelize_1.Sequelize({
    host: config_1.default.db.hostname,
    port: config_1.default.db.port,
    database: config_1.default.db.database,
    username: config_1.default.db.username,
    password: config_1.default.db.password,
    dialect: config_1.default.db.driver,
    storage: config_1.default.db.database,
    pool: {
        max: config_1.default.db.pool.max,
        min: 0,
        acquire: 30000,
        idle: 10000,
    },
});
//# sourceMappingURL=db.js.map