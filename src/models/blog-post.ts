import { DataTypes, Model } from "sequelize";
import { sequelize } from "../db";

export default class BlogPost extends Model {}

BlogPost.init(
    {
        user_id: {
			type: DataTypes.BIGINT({unsigned: true}),
			onDelete: 'CASCADE',
			allowNull: false,
		},
		title: {
			type: DataTypes.STRING(225), 
			allowNull: false,
		},
		slug: {
			type: DataTypes.STRING(225), 
			unique: true,
			allowNull: false,
		},
		excerpt: {
			type: DataTypes.TEXT(), 
			allowNull: false,
		},
		content: {
			type: DataTypes.TEXT(), 
			allowNull: false,
		},
		published_at: {
			type: DataTypes.DATE(), 
			allowNull: false,
		},
		is_active: {
			type: DataTypes.BOOLEAN(), 
			allowNull: false,
            defaultValue: true
		},
		
    },
    {
        sequelize,
        timestamps: true,
        paranoid: true,
        modelName: 'BlogPost'
    }
)