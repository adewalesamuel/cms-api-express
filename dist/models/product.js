"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const db_1 = require("../db");
class Product extends sequelize_1.Model {
}
exports.default = Product;
Product.init({
    banner: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: true,
    },
    title: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
    description: {
        type: sequelize_1.DataTypes.TEXT(),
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
    modelName: 'Product'
});
//# sourceMappingURL=product.js.map