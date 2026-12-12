import { DataTypes, Model } from "sequelize";
import { sequelize } from "../db";

export default class SectionType extends Model {}

SectionType.init(
    {
        label: {
			type: DataTypes.STRING(225), 
			allowNull: false,
		},
		code: {
			type: DataTypes.STRING(225), 
			unique: true,
			allowNull: false,
		},
		description: {
			type: DataTypes.TEXT(), 
			allowNull: true,
		},
		allows_file_upload: {
			type: DataTypes.BOOLEAN(), 
			allowNull: false,
            defaultValue: true
		},
		upload_profile: {
			type: DataTypes.BOOLEAN(), 
			allowNull: false,
            defaultValue: true
		},
		sort_order: {
			type: DataTypes.INTEGER(), 
			allowNull: true,
            defaultValue: 0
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
        modelName: 'SectionType'
    }
)