import { DataTypes, Model } from "sequelize";
import { sequelize } from "../db";

export default class Region extends Model {}

Region.init(
    {
        name: {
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
        modelName: 'Region'
    }
)