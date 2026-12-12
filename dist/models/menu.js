"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const db_1 = require("../db");
class Menu extends sequelize_1.Model {
}
exports.default = Menu;
Menu.init({
    label: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
    slug: {
        type: sequelize_1.DataTypes.STRING(225),
        unique: true,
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
    modelName: 'Menu'
});
//# sourceMappingURL=menu.js.map