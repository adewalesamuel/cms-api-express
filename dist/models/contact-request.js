"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const db_1 = require("../db");
class ContactRequest extends sequelize_1.Model {
}
exports.default = ContactRequest;
ContactRequest.init({
    last_name: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
    first_name: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
    email: {
        type: sequelize_1.DataTypes.STRING(225),
        unique: true,
        allowNull: false,
    },
    phone: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
        unique: true
    },
    subject: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
    message: {
        type: sequelize_1.DataTypes.TEXT(),
        allowNull: false,
    },
    status: {
        type: sequelize_1.DataTypes.ENUM('pending', 'canceled', 'validated'),
        allowNull: false,
    },
}, {
    sequelize: db_1.sequelize,
    timestamps: true,
    paranoid: true,
    modelName: 'ContactRequest'
});
//# sourceMappingURL=contact-request.js.map