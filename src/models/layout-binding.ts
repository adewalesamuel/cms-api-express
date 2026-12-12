import { DataTypes, Model } from "sequelize";
import { sequelize } from "../db";

export default class LayoutBinding extends Model {}

LayoutBinding.init(
    {
        layout_type: {
			type: DataTypes.ENUM('pending', 'canceled', 'validated'), 
			allowNull: false,
		},
		page_id: {
			type: DataTypes.BIGINT({unsigned: true}), 
			onDelete: 'SET NULL',
			allowNull: true,
		},
		section_ids: {
			type: DataTypes.JSON(), 
			allowNull: false,
		},
		
    },
    {
        sequelize,
        timestamps: true,
        paranoid: true,
        modelName: 'LayoutBinding'
    }
)