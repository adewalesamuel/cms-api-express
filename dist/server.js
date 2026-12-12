"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const config_1 = __importDefault(require("./config"));
const db_1 = require("./db");
const { port } = config_1.default;
app_1.default.listen(port, async () => {
    console.log('Sequilize models sync...');
    await db_1.sequelize.sync({ alter: true, logging: false, force: false });
    console.log('Server started at', port);
});
//# sourceMappingURL=server.js.map