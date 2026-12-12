"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const db_1 = require("../db");
class LayoutBinding extends sequelize_1.Model {
}
exports.default = LayoutBinding;
LayoutBinding.init({
    layout_type: {
        type: sequelize_1.DataTypes.ENUM('pending', 'canceled', 'validated'),
        allowNull: false,
    },
    page_id: {
        type: sequelize_1.DataTypes.BIGINT({ unsigned: true }),
        onDelete: 'SET NULL',
        allowNull: true,
    },
    section_ids: {
        type: sequelize_1.DataTypes.JSON(),
        allowNull: false,
    },
}, {
    sequelize: db_1.sequelize,
    timestamps: true,
    paranoid: true,
    modelName: 'LayoutBinding'
});
//# sourceMappingURL=layout-binding.js.map