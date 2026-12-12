"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const comments_1 = __importDefault(require("../../models/comments"));
class CommentsRepository {
    factory;
    constructor(factory) {
        this.factory = factory;
    }
    async getAll() {
        const models = await comments_1.default.findAll();
        return models.map(this.factory.modelToEntity);
    }
    async getPaginated(page, pageSize) {
        const { max, ceil } = Math;
        const { count, rows } = await comments_1.default.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const commentss = rows.map(this.factory.modelToEntity);
        const metaData = {
            current_page: page,
            last_page: max(1, ceil(count / pageSize)),
            per_page: pageSize,
            current_length: rows.length,
            total: count,
        };
        return [commentss, metaData];
    }
    async getById(id) {
        const model = await comments_1.default.findByPk(id);
        if (!model)
            return null;
        return this.factory.modelToEntity(model);
    }
    async save(comments) {
        const model = this.factory.entityToModel(comments);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async update(id, comments) {
        const model = await comments_1.default.findByPk(id);
        if (!model)
            return comments;
        model.set({
            author_name: comments.author_name ?? model.getDataValue('author_name'),
            author_email: comments.author_email ?? model.getDataValue('author_email'),
            content: comments.content ?? model.getDataValue('content'),
        });
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async delete(id) {
        const model = await comments_1.default.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? comments_1.default.build());
    }
}
exports.default = CommentsRepository;
//# sourceMappingURL=repository.js.map