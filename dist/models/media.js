"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const db_1 = require("../db");
class Media extends sequelize_1.Model {
}
exports.default = Media;
Media.init({
    kind: {
        type: sequelize_1.DataTypes.ENUM('pending', 'canceled', 'validated'),
        allowNull: false,
    },
    original_name: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
    mime_type: {
        type: sequelize_1.DataTypes.ENUM('pending', 'canceled', 'validated'),
        allowNull: false,
    },
    size_in_bytes: {
        type: sequelize_1.DataTypes.INTEGER(),
        allowNull: false,
    },
    url: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
}, {
    sequelize: db_1.sequelize,
    timestamps: true,
    paranoid: true,
    modelName: 'Media'
});
//# sourceMappingURL=media.js.map