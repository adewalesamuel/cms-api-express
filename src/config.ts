import dotenv from 'dotenv';
import process from 'node:process';

dotenv.config();

const config = {
    port: Number(process.env['PORT']) || '3000',
    environment: process.env['NODE_ENV'] || 'development',
    apiPrefix: process.env['API_PREFIX'] || '/api',

    db: {
        driver: process.env["DB_DRIVER"] || 'sqlite',
        hostname: process.env["DB_HOSTNAME"] || 'localhost',
        port: Number(process.env["DB_PORT"]) || 3306,
        database: process.env["DB_DATABASE"] || 'db',
        username: process.env["DB_USERNAME"] || 'root',
        password: process.env["DB_PASSWORD"] || '',

        pool: {
            max: Number(process.env['DB_POOL_MAX']) || 5
        }
    },

    jwt: {
        secret: process.env["JWT_SECRET"] || '',
        exp: Number(process.env["JWT_EXPIRE_IN_HOURS"]) || 3
    }
} as const

export default config;