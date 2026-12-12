"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const role_1 = __importDefault(require("../../models/role"));
const entity_1 = __importDefault(require("./entity"));
class RoleFactory {
    constructor() { }
    entityToModel(role) {
        return role_1.default.build({
            id: role.id,
            label: role.label,
            permission_ids: role.permission_ids,
            is_active: role.is_active,
            createdAt: role.createdAt,
            updatedAt: role.updatedAt,
            deletedAt: role.deletedAt,
        });
    }
    modelToEntity(model) {
        return new entity_1.default(model.getDataValue('id') || null, model.getDataValue('label') || null, model.getDataValue('permission_ids') || null, model.getDataValue('is_active') || null, model.getDataValue('createdAt') || null, model.getDataValue('updatedAt') || null, model.getDataValue('deletedAt') || null);
    }
}
exports.default = RoleFactory;
//# sourceMappingURL=factory.js.map