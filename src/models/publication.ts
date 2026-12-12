import { DataTypes, Model } from "sequelize";
import { sequelize } from "../db";

export default class Publication extends Model {}

Publication.init(
    {
        image_url: {
			type: DataTypes.STRING(225), 
			allowNull: false,
		},
		title: {
			type: DataTypes.STRING(225), 
			allowNull: false,
		},
		description: {
			type: DataTypes.TEXT(), 
			allowNull: true,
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
        modelName: 'Publication'
    }
)