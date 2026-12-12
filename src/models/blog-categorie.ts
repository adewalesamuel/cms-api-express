import { DataTypes, Model } from "sequelize";
import { sequelize } from "../db";

export default class BlogCategorie extends Model {}

BlogCategorie.init(
    {
        slug: {
			type: DataTypes.STRING(225), 
			unique: true,
			allowNull: false,
		},
		label: {
			type: DataTypes.STRING(225), 
			allowNull: false,
            unique: true
		},
		description: {
			type: DataTypes.TEXT(), 
			allowNull: true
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
        modelName: 'BlogCategorie'
    }
)