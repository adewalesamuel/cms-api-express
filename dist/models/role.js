"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const db_1 = require("../db");
class Role extends sequelize_1.Model {
}
exports.default = Role;
Role.init({
    label: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
    permission_ids: {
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
    modelName: 'Role'
});
//# sourceMappingURL=role.js.map