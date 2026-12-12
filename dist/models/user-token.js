"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const db_1 = require("../db");
class UserToken extends sequelize_1.Model {
}
exports.default = UserToken;
UserToken.init({
    user_id: {
        type: sequelize_1.DataTypes.BIGINT({ unsigned: true }),
        onDelete: 'CASCADE',
        allowNull: false,
    },
    jti: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
    ip: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
    user_agent: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
    expires_at: {
        type: sequelize_1.DataTypes.DATE(),
        allowNull: false,
    },
    revoked_at: {
        type: sequelize_1.DataTypes.DATE(),
        allowNull: false,
    },
}, {
    sequelize: db_1.sequelize,
    timestamps: true,
    paranoid: true,
    modelName: 'UserToken'
});
//# sourceMappingURL=user-token.js.map