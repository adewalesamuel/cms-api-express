"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const db_1 = require("../db");
class Faq extends sequelize_1.Model {
}
exports.default = Faq;
Faq.init({
    question: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
    answer: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
    category: {
        type: sequelize_1.DataTypes.ENUM('pending', 'canceled', 'validated'),
        allowNull: false,
    },
    sort_order: {
        type: sequelize_1.DataTypes.INTEGER(),
        allowNull: true,
        defaultValue: 0,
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
    modelName: 'Faq'
});
//# sourceMappingURL=faq.js.map