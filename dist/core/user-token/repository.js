"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const user_token_1 = __importDefault(require("../../models/user-token"));
class UserTokenRepository {
    factory;
    constructor(factory) {
        this.factory = factory;
    }
    async getAll() {
        const models = await user_token_1.default.findAll({ include: 'User' });
        return models.map(this.factory.modelToEntity);
    }
    async getPaginated(page, pageSize) {
        const { max, ceil } = Math;
        const { count, rows } = await user_token_1.default.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
            include: 'User',
        });
        const userTokens = rows.map(this.factory.modelToEntity);
        const metaData = {
            current_page: page,
            last_page: max(1, ceil(count / pageSize)),
            per_page: pageSize,
            current_length: rows.length,
            total: count,
        };
        return [userTokens, metaData];
    }
    async getAllByUserId(userId) {
        const models = await user_token_1.default.findAll({
            where: { user_id: userId },
            include: 'User',
        });
        return models.map(this.factory.modelToEntity);
    }
    async getPaginatedByUserId(userId, page, pageSize) {
        const { max, ceil } = Math;
        const { count, rows } = await user_token_1.default.findAndCountAll({
            where: { user_id: userId },
            offset: (page - 1) * pageSize,
            limit: pageSize,
            include: 'User',
        });
        const userTokens = rows.map(this.factory.modelToEntity);
        const metaData = {
            current_page: page,
            last_page: max(1, ceil(count / pageSize)),
            per_page: pageSize,
            current_length: rows.length,
            total: count,
        };
        return [userTokens, metaData];
    }
    async getById(id) {
        const model = await user_token_1.default.findByPk(id, { include: 'User' });
        if (!model)
            return null;
        return this.factory.modelToEntity(model);
    }
    async getByUserId(id, userId) {
        const model = await user_token_1.default.findOne({
            where: {
                id: id,
                user_id: userId
            },
            include: 'User',
        });
        if (!model)
            return null;
        return this.factory.modelToEntity(model);
    }
    async save(userToken) {
        const model = this.factory.entityToModel(userToken);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async update(id, userToken) {
        const model = await user_token_1.default.findByPk(id);
        if (!model)
            return userToken;
        model.set({
            user_id: userToken.user_id ?? model.getDataValue('user_id'),
            jti: userToken.jti ?? model.getDataValue('jti'),
            ip: userToken.ip ?? model.getDataValue('ip'),
            user_agent: userToken.user_agent ?? model.getDataValue('user_agent'),
            expires_at: userToken.expires_at ?? model.getDataValue('expires_at'),
            revoked_at: userToken.revoked_at ?? model.getDataValue('revoked_at'),
        });
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async delete(id) {
        const model = await user_token_1.default.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? user_token_1.default.build());
    }
}
exports.default = UserTokenRepository;
//# sourceMappingURL=repository.js.map