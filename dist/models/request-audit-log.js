"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const db_1 = require("../db");
class RequestAuditLog extends sequelize_1.Model {
}
exports.default = RequestAuditLog;
RequestAuditLog.init({
    user_id: {
        type: sequelize_1.DataTypes.BIGINT({ unsigned: true }),
        onDelete: 'CASCADE',
        allowNull: false,
    },
    action: {
        type: sequelize_1.DataTypes.ENUM('pending', 'canceled', 'validated'),
        allowNull: false,
    },
    payload: {
        type: sequelize_1.DataTypes.JSON(),
        allowNull: false,
    },
    http_method: {
        type: sequelize_1.DataTypes.ENUM('pending', 'canceled', 'validated'),
        allowNull: false,
    },
    path: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
    status_code: {
        type: sequelize_1.DataTypes.INTEGER(),
        allowNull: false,
    },
    duration_ms: {
        type: sequelize_1.DataTypes.INTEGER(),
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
}, {
    sequelize: db_1.sequelize,
    timestamps: true,
    paranoid: true,
    modelName: 'RequestAuditLog'
});
//# sourceMappingURL=request-audit-log.js.map