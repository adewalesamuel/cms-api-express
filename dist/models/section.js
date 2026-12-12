"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const db_1 = require("../db");
class Section extends sequelize_1.Model {
}
exports.default = Section;
Section.init({
    page_id: {
        type: sequelize_1.DataTypes.BIGINT({ unsigned: true }),
        onDelete: 'CASCADE',
        allowNull: false,
    },
    section_type: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
    component: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
    title: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
    href: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
    content: {
        type: sequelize_1.DataTypes.JSON(),
        allowNull: false,
    },
    sort_order: {
        type: sequelize_1.DataTypes.INTEGER(),
        allowNull: true,
        defaultValue: 0,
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
    modelName: 'Section'
});
//# sourceMappingURL=section.js.map