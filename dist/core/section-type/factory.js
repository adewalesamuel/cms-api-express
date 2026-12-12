"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const section_type_1 = __importDefault(require("../../models/section-type"));
const entity_1 = __importDefault(require("./entity"));
class SectionTypeFactory {
    constructor() { }
    entityToModel(sectionType) {
        return section_type_1.default.build({
            id: sectionType.id,
            label: sectionType.label,
            code: sectionType.code,
            description: sectionType.description,
            allows_file_upload: sectionType.allows_file_upload,
            upload_profile: sectionType.upload_profile,
            sort_order: sectionType.sort_order,
            is_active: sectionType.is_active,
            createdAt: sectionType.createdAt,
            updatedAt: sectionType.updatedAt,
            deletedAt: sectionType.deletedAt,
        });
    }
    modelToEntity(model) {
        return new entity_1.default(model.getDataValue('id') || null, model.getDataValue('label') || null, model.getDataValue('code') || null, model.getDataValue('description') || null, model.getDataValue('allows_file_upload') || null, model.getDataValue('upload_profile') || null, model.getDataValue('sort_order') || null, model.getDataValue('is_active') || null, model.getDataValue('createdAt') || null, model.getDataValue('updatedAt') || null, model.getDataValue('deletedAt') || null);
    }
}
exports.default = SectionTypeFactory;
//# sourceMappingURL=factory.js.map