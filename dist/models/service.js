"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const db_1 = require("../db");
class Service extends sequelize_1.Model {
}
exports.default = Service;
Service.init({
    name: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
    icon: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
    is_active: {
        type: sequelize_1.DataTypes.BOOLEAN(),
        allowNull: false,
        defaultValue: true
    },
}, {
    sequelize: db_1.sequelize,
    timestamps: true,
    paranoid: true,
    modelName: 'Service'
});
//# sourceMappingURL=service.js.map