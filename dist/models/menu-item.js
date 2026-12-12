"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const db_1 = require("../db");
class MenuItem extends sequelize_1.Model {
}
exports.default = MenuItem;
MenuItem.init({
    menu_id: {
        type: sequelize_1.DataTypes.BIGINT({ unsigned: true }),
        onDelete: 'CASCADE',
        allowNull: false,
    },
    label: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false
    },
    url: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
    sort_order: {
        type: sequelize_1.DataTypes.INTEGER(),
        allowNull: true,
        defaultValue: 0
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
    modelName: 'MenuItem'
});
//# sourceMappingURL=menu-item.js.map