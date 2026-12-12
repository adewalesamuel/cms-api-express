"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const db_1 = require("../db");
class BlogPost extends sequelize_1.Model {
}
exports.default = BlogPost;
BlogPost.init({
    user_id: {
        type: sequelize_1.DataTypes.BIGINT({ unsigned: true }),
        onDelete: 'CASCADE',
        allowNull: false,
    },
    title: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
    slug: {
        type: sequelize_1.DataTypes.STRING(225),
        unique: true,
        allowNull: false,
    },
    excerpt: {
        type: sequelize_1.DataTypes.TEXT(),
        allowNull: false,
    },
    content: {
        type: sequelize_1.DataTypes.TEXT(),
        allowNull: false,
    },
    published_at: {
        type: sequelize_1.DataTypes.DATE(),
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
    modelName: 'BlogPost'
});
//# sourceMappingURL=blog-post.js.map