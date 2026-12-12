import { DataTypes, Model } from "sequelize";
import { sequelize } from "../db";

export default class Role extends Model {}

Role.init(
    {
        label: {
			type: DataTypes.STRING(225), 
			allowNull: false,
		},
		permission_ids: {
			type: DataTypes.JSON(), 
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
        modelName: 'Role'
    }
)