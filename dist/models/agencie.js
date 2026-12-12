"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const db_1 = require("../db");
class Agencie extends sequelize_1.Model {
}
exports.default = Agencie;
Agencie.init({
    name: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
        unique: true,
    },
    banner: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: true,
    },
    location: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: true,
    },
    phone: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
        unique: true
    },
    has_gab: {
        type: sequelize_1.DataTypes.BOOLEAN(),
        allowNull: false,
        defaultValue: true
    },
    region_id: {
        type: sequelize_1.DataTypes.BIGINT({ unsigned: true }),
        onDelete: 'CASCADE',
        allowNull: false,
    },
    service_ids: {
        type: sequelize_1.DataTypes.JSON(),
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
    modelName: 'Agencie'
});
//# sourceMappingURL=agencie.js.map