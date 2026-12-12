import { DataTypes, Model } from "sequelize";
import { sequelize } from "../db";

export default class Popup extends Model {}

Popup.init(
    {
        page_id: {
			type: DataTypes.BIGINT({unsigned: true}), 
			onDelete: 'SET NULL',
			allowNull: true,
		},
		title: {
			type: DataTypes.STRING(225), 
			allowNull: false,
		},
		content_type: {
			type: DataTypes.ENUM('pending', 'canceled', 'validated'), 
			allowNull: false,
		},
		media_url: {
			type: DataTypes.STRING(225), 
			allowNull: false,
		},
		link_url: {
			type: DataTypes.STRING(225), 
			allowNull: false,
		},
		starts_at: {
			type: DataTypes.DATE(), 
			allowNull: false,
		},
		ends_at: {
			type: DataTypes.DATE(), 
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
        modelName: 'Popup'
    }
)