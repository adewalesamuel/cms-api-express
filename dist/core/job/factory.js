"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const job_1 = __importDefault(require("../../models/job"));
const entity_1 = __importDefault(require("./entity"));
class JobFactory {
    constructor() { }
    entityToModel(job) {
        return job_1.default.build({
            id: job.id,
            title: job.title,
            description: job.description,
            is_active: job.is_active,
            createdAt: job.createdAt,
            updatedAt: job.updatedAt,
            deletedAt: job.deletedAt,
        });
    }
    modelToEntity(model) {
        return new entity_1.default(model.getDataValue('id') || null, model.getDataValue('title') || null, model.getDataValue('description') || null, model.getDataValue('is_active') || null, model.getDataValue('createdAt') || null, model.getDataValue('updatedAt') || null, model.getDataValue('deletedAt') || null);
    }
}
exports.default = JobFactory;
//# sourceMappingURL=factory.js.map