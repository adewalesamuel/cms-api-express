"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const db_1 = require("../db");
class Page extends sequelize_1.Model {
}
exports.default = Page;
Page.init({
    title: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
    slug: {
        type: sequelize_1.DataTypes.STRING(225),
        unique: true,
        allowNull: false,
    },
    meta_title: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
    meta_description: {
        type: sequelize_1.DataTypes.TEXT(),
        allowNull: true,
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
    modelName: 'Page'
});
//# sourceMappingURL=page.js.map