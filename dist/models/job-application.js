"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const db_1 = require("../db");
class JobApplication extends sequelize_1.Model {
}
exports.default = JobApplication;
JobApplication.init({
    last_name: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
    first_name: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
    email: {
        type: sequelize_1.DataTypes.STRING(225),
        unique: true,
        allowNull: false,
    },
    phone: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
        unique: true
    },
    job_offer_id: {
        type: sequelize_1.DataTypes.BIGINT({ unsigned: true }),
        onDelete: 'CASCADE',
        allowNull: false,
    },
    message: {
        type: sequelize_1.DataTypes.TEXT(),
        allowNull: false,
    },
    cover_letter_url: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
    cv_url: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
}, {
    sequelize: db_1.sequelize,
    timestamps: true,
    paranoid: true,
    modelName: 'JobApplication'
});
//# sourceMappingURL=job-application.js.map