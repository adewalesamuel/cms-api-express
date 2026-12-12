"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const db_1 = require("../db");
class JobOffer extends sequelize_1.Model {
}
exports.default = JobOffer;
JobOffer.init({
    job_id: {
        type: sequelize_1.DataTypes.BIGINT({ unsigned: true }),
        onDelete: 'CASCADE',
        allowNull: false,
    },
    title: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
    location: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
    level: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: false,
    },
    description: {
        type: sequelize_1.DataTypes.TEXT(),
        allowNull: true,
    },
    employment_type: {
        type: sequelize_1.DataTypes.ENUM('pending', 'canceled', 'validated'),
        allowNull: false,
    },
    salary: {
        type: sequelize_1.DataTypes.STRING(225),
        allowNull: true,
    },
    publication_date: {
        type: sequelize_1.DataTypes.DATE(),
        allowNull: false,
        defaultValue: sequelize_1.DataTypes.NOW()
    },
    expiration_date: {
        type: sequelize_1.DataTypes.DATE(),
        allowNull: false,
    },
    is_active: {
        type: sequelize_1.DataTypes.BOOLEAN(),
        allowNull: false,
        defaultValue: true
    },
}, {
    sequelize: db_1.sequelize,
    timestamps: true,
    paranoid: true,
    modelName: 'JobOffer'
});
//# sourceMappingURL=job-offer.js.map