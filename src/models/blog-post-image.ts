import { DataTypes, Model } from "sequelize";
import { sequelize } from "../db";

export default class BlogPostImage extends Model {}

BlogPostImage.init(
    {
        blog_post_id: {
			type: DataTypes.BIGINT({unsigned: true}), 
			onDelete: 'CASCADE',
			allowNull: false,
		},
		author_name: {
			type: DataTypes.STRING(225), 
			allowNull: false,
		},
		author_email: {
			type: DataTypes.STRING(225), 
			allowNull: false,
		},
		content: {
			type: DataTypes.TEXT(), 
			allowNull: false,
		},
		is_approved: {
			type: DataTypes.BOOLEAN(), 
			allowNull: false,
            defaultValue: true
		},
		
    },
    {
        sequelize,
        timestamps: true,
        paranoid: true,
        modelName: 'BlogPostImage'
    }
)