"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const db_1 = require("../db");
class User extends sequelize_1.Model {
}
exports.default = User;
User.init({
    first_name: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
    last_name: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
    email: {
        type: sequelize_1.DataTypes.STRING(225),
        unique: true,
        allowNull: false,
    },
    email_verified_at: {
        type: sequelize_1.DataTypes.DATE(),
        allowNull: true,
    },
    password: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
}, {
    sequelize: db_1.sequelize,
    timestamps: true,
    paranoid: true,
    modelName: 'User'
});
//# sourceMappingURL=user.js.map