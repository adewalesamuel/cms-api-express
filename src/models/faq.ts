import { DataTypes, Model } from "sequelize";
import { sequelize } from "../db";

export default class Faq extends Model {}

Faq.init(
    {
        question: {
			type: DataTypes.STRING(225), 
			allowNull: false,
		},
		answer: {
			type: DataTypes.STRING(225), 
			allowNull: false,
		},
		category: {
			type: DataTypes.ENUM('pending', 'canceled', 'validated'), 
			allowNull: false,
		},
		sort_order: {
			type: DataTypes.INTEGER(), 
			allowNull: true,
            defaultValue: 0,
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
        modelName: 'Faq'
    }
)