import { DataTypes, Model } from "sequelize";
import { sequelize } from "../db";

export default class Page extends Model {}

Page.init(
    {
        title: {
			type: DataTypes.STRING(225), 
			allowNull: false,
		},
		slug: {
			type: DataTypes.STRING(225), 
			unique: true,
			allowNull: false,
		},
		meta_title: {
			type: DataTypes.STRING(225), 
			allowNull: false,
		},
		meta_description: {
			type: DataTypes.TEXT(), 
			allowNull: true,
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
        modelName: 'Page'
    }
)