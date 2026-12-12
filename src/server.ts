import app from "./app";
import config from "./config";
import { sequelize } from "./db";

const {port} = config;

app.listen(port, async () => {
    console.log('Sequilize models sync...');
    await sequelize.sync({alter: true, logging: false, force: false});
    console.log('Server started at', port)
})