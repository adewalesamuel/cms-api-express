"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const db_1 = require("../db");
class Popup extends sequelize_1.Model {
}
exports.default = Popup;
Popup.init({
    page_id: {
        type: sequelize_1.DataTypes.BIGINT({ unsigned: true }),
        onDelete: 'SET NULL',
        allowNull: true,
    },
    title: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
    content_type: {
        type: sequelize_1.DataTypes.ENUM('pending', 'canceled', 'validated'),
        allowNull: false,
    },
    media_url: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
    link_url: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
    starts_at: {
        type: sequelize_1.DataTypes.DATE(),
        allowNull: false,
    },
    ends_at: {
        type: sequelize_1.DataTypes.DATE(),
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
    modelName: 'Popup'
});
//# sourceMappingURL=popup.js.map