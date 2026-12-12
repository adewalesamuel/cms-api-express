import { DataTypes, Model } from "sequelize";
import { sequelize } from "../db";

export default class Permission extends Model {}

Permission.init(
    {
        label: {
			type: DataTypes.STRING(225), 
			allowNull: false,
            unique: true,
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
        modelName: 'Permission'
    }
)