import { DataTypes, Model } from "sequelize";
import { sequelize } from "../db";

export default class Section extends Model {}

Section.init(
    {
        page_id: {
			type: DataTypes.BIGINT({unsigned: true}), 
			onDelete: 'CASCADE',
			allowNull: false,
		},
		section_type: {
			type: DataTypes.STRING(225), 
			allowNull: false,
		},
		component: {
			type: DataTypes.STRING(225), 
			allowNull: false,
		},
		title: {
			type: DataTypes.STRING(225), 
			allowNull: false,
		},
		href: {
			type: DataTypes.STRING(225), 
			allowNull: false,
		},
		content: {
			type: DataTypes.JSON(), 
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
        modelName: 'Section'
    }
)