import { DataTypes, Model } from "sequelize";
import { sequelize } from "../db";

export default class RequestAuditLog extends Model {}

RequestAuditLog.init(
    {
        user_id: {
			type: DataTypes.BIGINT({unsigned: true}), 
			onDelete: 'CASCADE',
			allowNull: false,
		},
		action: {
			type: DataTypes.ENUM('pending', 'canceled', 'validated'), 
			allowNull: false,
		},
		payload: {
			type: DataTypes.JSON(), 
			allowNull: false,
		},
		http_method: {
			type: DataTypes.ENUM('pending', 'canceled', 'validated'), 
			allowNull: false,
		},
		path: {
			type: DataTypes.STRING(225), 
			allowNull: false,
		},
		status_code: {
			type: DataTypes.INTEGER(), 
			allowNull: false,
		},
		duration_ms: {
			type: DataTypes.INTEGER(), 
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
		
    },
    {
        sequelize,
        timestamps: true,
        paranoid: true,
        modelName: 'RequestAuditLog'
    }
)