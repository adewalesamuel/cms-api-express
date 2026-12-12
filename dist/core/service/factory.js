"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const service_1 = __importDefault(require("../../models/service"));
const entity_1 = __importDefault(require("./entity"));
class ServiceFactory {
    constructor() { }
    entityToModel(service) {
        return service_1.default.build({
            id: service.id,
            name: service.name,
            icon: service.icon,
            is_active: service.is_active,
            createdAt: service.createdAt,
            updatedAt: service.updatedAt,
            deletedAt: service.deletedAt,
        });
    }
    modelToEntity(model) {
        return new entity_1.default(model.getDataValue('id') || null, model.getDataValue('name') || null, model.getDataValue('icon') || null, model.getDataValue('is_active') || null, model.getDataValue('createdAt') || null, model.getDataValue('updatedAt') || null, model.getDataValue('deletedAt') || null);
    }
}
exports.default = ServiceFactory;
//# sourceMappingURL=factory.js.map