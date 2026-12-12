import { DataTypes, Model } from "sequelize";
import { sequelize } from "../db";

export default class Service extends Model {}

Service.init(
    {
        name: {
			type: DataTypes.STRING(225), 
			allowNull: false,
		},
		icon: {
			type: DataTypes.STRING(225), 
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
        modelName: 'Service'
    }
)