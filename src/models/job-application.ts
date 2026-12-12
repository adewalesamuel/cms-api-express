import { DataTypes, Model } from "sequelize";
import { sequelize } from "../db";

export default class JobApplication extends Model {}

JobApplication.init(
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
		job_offer_id: {
			type: DataTypes.BIGINT({unsigned: true}), 
			onDelete: 'CASCADE',
			allowNull: false,
		},
		message: {
			type: DataTypes.TEXT(), 
			allowNull: false,
		},
		cover_letter_url: {
			type: DataTypes.STRING(225), 
			allowNull: false,
		},
		cv_url: {
			type: DataTypes.STRING(225), 
			allowNull: false,
		},
		
    },
    {
        sequelize,
        timestamps: true,
        paranoid: true,
        modelName: 'JobApplication'
    }
)