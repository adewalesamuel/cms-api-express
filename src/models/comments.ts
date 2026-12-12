import { DataTypes, Model } from "sequelize";
import { sequelize } from "../db";

export default class Comments extends Model {}

Comments.init(
    {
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
		
    },
    {
        sequelize,
        timestamps: true,
        paranoid: true,
        modelName: 'Comments'
    }
)