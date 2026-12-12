import { DataTypes, Model } from "sequelize";
import { sequelize } from "../db";

export default class JobOffer extends Model {}

JobOffer.init(
    {
        job_id: {
			type: DataTypes.BIGINT({unsigned: true}), 
			onDelete: 'CASCADE',
			allowNull: false,
		},
		title: {
			type: DataTypes.STRING(225), 
			allowNull: false,
		},
		location: {
			type: DataTypes.STRING(225), 
			allowNull: false,
		},
		level: {
			type: DataTypes.STRING(225), 
			allowNull: false,
		},
		description: {
			type: DataTypes.TEXT(), 
			allowNull: true,
		},
		employment_type: {
			type: DataTypes.ENUM('pending', 'canceled', 'validated'), 
			allowNull: false,
		},
		salary: {
			type: DataTypes.STRING(225), 
			allowNull: true,
		},
		publication_date: {
			type: DataTypes.DATE(), 
			allowNull: false,
			defaultValue: DataTypes.NOW()
		},
		expiration_date: {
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
        modelName: 'JobOffer'
    }
)