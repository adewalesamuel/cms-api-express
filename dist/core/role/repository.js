"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const role_1 = __importDefault(require("../../models/role"));
class RoleRepository {
    factory;
    constructor(factory) {
        this.factory = factory;
    }
    async getAll() {
        const models = await role_1.default.findAll();
        return models.map(this.factory.modelToEntity);
    }
    async getPaginated(page, pageSize) {
        const { max, ceil } = Math;
        const { count, rows } = await role_1.default.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const roles = rows.map(this.factory.modelToEntity);
        const metaData = {
            current_page: page,
            last_page: max(1, ceil(count / pageSize)),
            per_page: pageSize,
            current_length: rows.length,
            total: count,
        };
        return [roles, metaData];
    }
    async getById(id) {
        const model = await role_1.default.findByPk(id);
        if (!model)
            return null;
        return this.factory.modelToEntity(model);
    }
    async save(role) {
        const model = this.factory.entityToModel(role);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async update(id, role) {
        const model = await role_1.default.findByPk(id);
        if (!model)
            return role;
        model.set({
            label: role.label ?? model.getDataValue('label'),
            permission_ids: role.permission_ids ?? model.getDataValue('permission_ids'),
            is_active: role.is_active ?? model.getDataValue('is_active'),
        });
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async delete(id) {
        const model = await role_1.default.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? role_1.default.build());
    }
}
exports.default = RoleRepository;
//# sourceMappingURL=repository.js.map