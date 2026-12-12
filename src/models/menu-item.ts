import { DataTypes, Model } from "sequelize";
import { sequelize } from "../db";

export default class MenuItem extends Model {}

MenuItem.init(
    {
        menu_id: {
			type: DataTypes.BIGINT({unsigned: true}), 
			onDelete: 'CASCADE',
			allowNull: false,
		},
		label: {
			type: DataTypes.STRING(225), 
			allowNull: false
		},
		url: {
			type: DataTypes.STRING(225), 
			allowNull: false,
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
        modelName: 'MenuItem'
    }
)