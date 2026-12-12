import { DataTypes, Model } from "sequelize";
import { sequelize } from "../db";

export default class ContactRequest extends Model {}

ContactRequest.init(
    {
        last_name: {
			type: DataTypes.STRING(225), 
			allowNull: false,
		},
		first_name: {
			type: DataTypes.STRING(225), 
			allowNull: false,
		},
		email: {
			type: DataTypes.STRING(225), 
			unique: true,
			allowNull: false,
		},
		phone: {
			type: DataTypes.STRING(225), 
			allowNull: false,
            unique: true
		},
		subject: {
			type: DataTypes.STRING(225), 
			allowNull: false,
		},
		message: {
			type: DataTypes.TEXT(), 
			allowNull: false,
		},
		status: {
			type: DataTypes.ENUM('pending', 'canceled', 'validated'), 
			allowNull: false,
		},
		
    },
    {
        sequelize,
        timestamps: true,
        paranoid: true,
        modelName: 'ContactRequest'
    }
)