import { DataTypes, Model } from "sequelize";
import { sequelize } from "../db";

export default class Agencie extends Model {}

Agencie.init(
    {
        name: {
			type: DataTypes.STRING(225), 
			allowNull: false,
			unique: true,
		},
		banner: {
			type: DataTypes.STRING(225), 
			allowNull: true,
		},
		location: {
			type: DataTypes.STRING(225), 
			allowNull: true,
		},
		phone: {
			type: DataTypes.STRING(225), 
			allowNull: false,
            unique: true
		},
		has_gab: {
			type: DataTypes.BOOLEAN(), 
			allowNull: false,
            defaultValue: true
		},
		region_id: {
			type: DataTypes.BIGINT({unsigned: true}), 
			onDelete: 'CASCADE',
			allowNull: false,
		},
		service_ids: {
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
        modelName: 'Agencie'
    }
)