"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const agencie_1 = __importDefault(require("../../models/agencie"));
const entity_1 = __importDefault(require("./entity"));
class AgencieFactory {
    constructor() { }
    entityToModel(agencie) {
        return agencie_1.default.build({
            id: agencie.id,
            name: agencie.name,
            banner: agencie.banner,
            location: agencie.location,
            phone: agencie.phone,
            has_gab: agencie.has_gab,
            region_id: agencie.region_id,
            service_ids: agencie.service_ids,
            is_active: agencie.is_active,
            createdAt: agencie.createdAt,
            updatedAt: agencie.updatedAt,
            deletedAt: agencie.deletedAt,
        });
    }
    modelToEntity(model) {
        return new entity_1.default(model.getDataValue('id') || null, model.getDataValue('name') || null, model.getDataValue('banner') || null, model.getDataValue('location') || null, model.getDataValue('phone') || null, model.getDataValue('has_gab') || null, model.getDataValue('region_id') || null, model.getDataValue('service_ids') || null, model.getDataValue('is_active') || null, model.getDataValue('createdAt') || null, model.getDataValue('updatedAt') || null, model.getDataValue('deletedAt') || null);
    }
}
exports.default = AgencieFactory;
//# sourceMappingURL=factory.js.map