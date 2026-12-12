import { DataTypes, Model } from "sequelize";
import { sequelize } from "../db";

export default class Menu extends Model {}

Menu.init(
    {
        label: {
			type: DataTypes.STRING(225), 
			allowNull: false,
		},
		slug: {
			type: DataTypes.STRING(225), 
			unique: true,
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
        modelName: 'Menu'
    }
)