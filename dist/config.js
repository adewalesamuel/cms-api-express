"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const node_process_1 = __importDefault(require("node:process"));
dotenv_1.default.config();
const config = {
    port: Number(node_process_1.default.env['PORT']) || '3000',
    environment: node_process_1.default.env['NODE_ENV'] || 'development',
    apiPrefix: node_process_1.default.env['API_PREFIX'] || '/api',
    db: {
        driver: node_process_1.default.env["DB_DRIVER"] || 'sqlite',
        hostname: node_process_1.default.env["DB_HOSTNAME"] || 'localhost',
        port: Number(node_process_1.default.env["DB_PORT"]) || 3306,
        database: node_process_1.default.env["DB_DATABASE"] || 'db',
        username: node_process_1.default.env["DB_USERNAME"] || 'root',
        password: node_process_1.default.env["DB_PASSWORD"] || '',
        pool: {
            max: Number(node_process_1.default.env['DB_POOL_MAX']) || 5
        }
    }
};
exports.default = config;
//# sourceMappingURL=config.js.map