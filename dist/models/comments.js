"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const db_1 = require("../db");
class Comments extends sequelize_1.Model {
}
exports.default = Comments;
Comments.init({
    author_name: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
    author_email: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
    content: {
        type: sequelize_1.DataTypes.TEXT(),
        allowNull: false,
    },
}, {
    sequelize: db_1.sequelize,
    timestamps: true,
    paranoid: true,
    modelName: 'Comments'
});
//# sourceMappingURL=comments.js.map