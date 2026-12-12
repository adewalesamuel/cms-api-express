"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const permission_1 = __importDefault(require("../../models/permission"));
class PermissionRepository {
    factory;
    constructor(factory) {
        this.factory = factory;
    }
    async getAll() {
        const models = await permission_1.default.findAll();
        return models.map(this.factory.modelToEntity);
    }
    async getPaginated(page, pageSize) {
        const { max, ceil } = Math;
        const { count, rows } = await permission_1.default.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const permissions = rows.map(this.factory.modelToEntity);
        const metaData = {
            current_page: page,
            last_page: max(1, ceil(count / pageSize)),
            per_page: pageSize,
            current_length: rows.length,
            total: count,
        };
        return [permissions, metaData];
    }
    async getById(id) {
        const model = await permission_1.default.findByPk(id);
        if (!model)
            return null;
        return this.factory.modelToEntity(model);
    }
    async save(permission) {
        const model = this.factory.entityToModel(permission);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async update(id, permission) {
        const model = await permission_1.default.findByPk(id);
        if (!model)
            return permission;
        model.set({
            label: permission.label ?? model.getDataValue('label'),
            is_active: permission.is_active ?? model.getDataValue('is_active'),
        });
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async delete(id) {
        const model = await permission_1.default.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? permission_1.default.build());
    }
}
exports.default = PermissionRepository;
//# sourceMappingURL=repository.js.map