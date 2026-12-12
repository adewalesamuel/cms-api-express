import { DataTypes, Model } from "sequelize";
import { sequelize } from "../db";

export default class Product extends Model {}

Product.init(
    {
        banner: {
			type: DataTypes.STRING(225), 
			allowNull: true,
		},
		title: {
			type: DataTypes.STRING(225), 
			allowNull: false,
		},
		description: {
			type: DataTypes.TEXT(), 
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
        modelName: 'Product'
    }
)