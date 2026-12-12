"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const db_1 = require("../db");
class BlogPostImage extends sequelize_1.Model {
}
exports.default = BlogPostImage;
BlogPostImage.init({
    blog_post_id: {
        type: sequelize_1.DataTypes.BIGINT({ unsigned: true }),
        onDelete: 'CASCADE',
        allowNull: false,
    },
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
    is_approved: {
        type: sequelize_1.DataTypes.BOOLEAN(),
        allowNull: false,
        defaultValue: true
    },
}, {
    sequelize: db_1.sequelize,
    timestamps: true,
    paranoid: true,
    modelName: 'BlogPostImage'
});
//# sourceMappingURL=blog-post-image.js.map