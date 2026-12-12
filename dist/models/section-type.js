"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const db_1 = require("../db");
class SectionType extends sequelize_1.Model {
}
exports.default = SectionType;
SectionType.init({
    label: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
    code: {
        type: sequelize_1.DataTypes.STRING(225),
        unique: true,
        allowNull: false,
    },
    description: {
        type: sequelize_1.DataTypes.TEXT(),
        allowNull: true,
    },
    allows_file_upload: {
        type: sequelize_1.DataTypes.BOOLEAN(),
        allowNull: false,
        defaultValue: true
    },
    upload_profile: {
        type: sequelize_1.DataTypes.BOOLEAN(),
        allowNull: false,
        defaultValue: true
    },
    sort_order: {
        type: sequelize_1.DataTypes.INTEGER(),
        allowNull: true,
        defaultValue: 0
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
    modelName: 'SectionType'
});
//# sourceMappingURL=section-type.js.map