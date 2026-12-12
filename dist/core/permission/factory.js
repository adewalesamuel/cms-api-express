"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const permission_1 = __importDefault(require("../../models/permission"));
const entity_1 = __importDefault(require("./entity"));
class PermissionFactory {
    constructor() { }
    entityToModel(permission) {
        return permission_1.default.build({
            id: permission.id,
            label: permission.label,
            is_active: permission.is_active,
            createdAt: permission.createdAt,
            updatedAt: permission.updatedAt,
            deletedAt: permission.deletedAt,
        });
    }
    modelToEntity(model) {
        return new entity_1.default(model.getDataValue('id') || null, model.getDataValue('label') || null, model.getDataValue('is_active') || null, model.getDataValue('createdAt') || null, model.getDataValue('updatedAt') || null, model.getDataValue('deletedAt') || null);
    }
}
exports.default = PermissionFactory;
//# sourceMappingURL=factory.js.map