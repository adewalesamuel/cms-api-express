"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const db_1 = require("../db");
class Publication extends sequelize_1.Model {
}
exports.default = Publication;
Publication.init({
    image_url: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
    title: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
    description: {
        type: sequelize_1.DataTypes.TEXT(),
        allowNull: true,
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
    modelName: 'Publication'
});
//# sourceMappingURL=publication.js.map