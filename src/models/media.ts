import { DataTypes, Model } from "sequelize";
import { sequelize } from "../db";

export default class Media extends Model {}

Media.init(
    {
        kind: {
			type: DataTypes.ENUM('pending', 'canceled', 'validated'), 
			allowNull: false,
		},
		original_name: {
			type: DataTypes.STRING(225), 
			allowNull: false,
		},
		mime_type: {
			type: DataTypes.ENUM('pending', 'canceled', 'validated'), 
			allowNull: false,
		},
		size_in_bytes: {
			type: DataTypes.INTEGER(), 
			allowNull: false,
		},
		url: {
			type: DataTypes.STRING(225), 
			allowNull: false,
		},
		
    },
    {
        sequelize,
        timestamps: true,
        paranoid: true,
        modelName: 'Media'
    }
)