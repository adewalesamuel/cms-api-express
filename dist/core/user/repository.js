"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const user_1 = __importDefault(require("../../models/user"));
class UserRepository {
    factory;
    constructor(factory) {
        this.factory = factory;
    }
    async getAll() {
        const models = await user_1.default.findAll();
        return models.map(this.factory.modelToEntity);
    }
    async getPaginated(page, pageSize) {
        const { max, ceil } = Math;
        const { count, rows } = await user_1.default.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const users = rows.map(this.factory.modelToEntity);
        const metaData = {
            current_page: page,
            last_page: max(1, ceil(count / pageSize)),
            per_page: pageSize,
            current_length: rows.length,
            total: count,
        };
        return [users, metaData];
    }
    async getById(id) {
        const model = await user_1.default.findByPk(id);
        if (!model)
            return null;
        return this.factory.modelToEntity(model);
    }
    async save(user) {
        const model = this.factory.entityToModel(user);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async update(id, user) {
        const model = await user_1.default.findByPk(id);
        if (!model)
            return user;
        model.set({
            first_name: user.first_name ?? model.getDataValue('first_name'),
            last_name: user.last_name ?? model.getDataValue('last_name'),
            email: user.email ?? model.getDataValue('email'),
            email_verified_at: user.email_verified_at ?? model.getDataValue('email_verified_at'),
            password: user.password ?? model.getDataValue('password'),
        });
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async delete(id) {
        const model = await user_1.default.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? user_1.default.build());
    }
}
exports.default = UserRepository;
//# sourceMappingURL=repository.js.map