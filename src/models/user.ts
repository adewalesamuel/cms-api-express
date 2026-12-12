import { DataTypes, Model } from "sequelize";
import { sequelize } from "../db";

export default class User extends Model {}

User.init(
    {
        first_name: {
			type: DataTypes.STRING(225), 
			allowNull: false,
		},
		last_name: {
			type: DataTypes.STRING(225), 
			allowNull: false,
		},
		email: {
			type: DataTypes.STRING(225), 
			unique: true,
			allowNull: false,
		},
		email_verified_at: {
			type: DataTypes.DATE(), 
			allowNull: true,
		},
		password: {
			type: DataTypes.STRING(225), 
			allowNull: false,
		},
		
    },
    {
        sequelize,
        timestamps: true,
        paranoid: true,
        modelName: 'User'
    }
)