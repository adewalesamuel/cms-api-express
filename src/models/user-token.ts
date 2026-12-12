import { DataTypes, Model } from "sequelize";
import { sequelize } from "../db";

export default class UserToken extends Model {}

UserToken.init(
    {
        user_id: {
			type: DataTypes.BIGINT({unsigned: true}), 
			onDelete: 'CASCADE',
			allowNull: false,
		},
		jti: {
			type: DataTypes.STRING(225), 
			allowNull: false,
		},
		ip: {
			type: DataTypes.STRING(225), 
			allowNull: false,
		},
		user_agent: {
			type: DataTypes.STRING(225), 
			allowNull: false,
		},
		expires_at: {
			type: DataTypes.DATE(), 
			allowNull: false,
		},
		revoked_at: {
			type: DataTypes.DATE(), 
			allowNull: false,
		},
		
    },
    {
        sequelize,
        timestamps: true,
        paranoid: true,
        modelName: 'UserToken'
    }
)