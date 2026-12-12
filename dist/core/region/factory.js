"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const region_1 = __importDefault(require("../../models/region"));
const entity_1 = __importDefault(require("./entity"));
class RegionFactory {
    constructor() { }
    entityToModel(region) {
        return region_1.default.build({
            id: region.id,
            name: region.name,
            is_active: region.is_active,
            createdAt: region.createdAt,
            updatedAt: region.updatedAt,
            deletedAt: region.deletedAt,
        });
    }
    modelToEntity(model) {
        return new entity_1.default(model.getDataValue('id') || null, model.getDataValue('name') || null, model.getDataValue('is_active') || null, model.getDataValue('createdAt') || null, model.getDataValue('updatedAt') || null, model.getDataValue('deletedAt') || null);
    }
}
exports.default = RegionFactory;
//# sourceMappingURL=factory.js.map