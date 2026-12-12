"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const publication_1 = __importDefault(require("../../models/publication"));
class PublicationRepository {
    factory;
    constructor(factory) {
        this.factory = factory;
    }
    async getAll() {
        const models = await publication_1.default.findAll();
        return models.map(this.factory.modelToEntity);
    }
    async getPaginated(page, pageSize) {
        const { max, ceil } = Math;
        const { count, rows } = await publication_1.default.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const publications = rows.map(this.factory.modelToEntity);
        const metaData = {
            current_page: page,
            last_page: max(1, ceil(count / pageSize)),
            per_page: pageSize,
            current_length: rows.length,
            total: count,
        };
        return [publications, metaData];
    }
    async getById(id) {
        const model = await publication_1.default.findByPk(id);
        if (!model)
            return null;
        return this.factory.modelToEntity(model);
    }
    async save(publication) {
        const model = this.factory.entityToModel(publication);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async update(id, publication) {
        const model = await publication_1.default.findByPk(id);
        if (!model)
            return publication;
        model.set({
            image_url: publication.image_url ?? model.getDataValue('image_url'),
            title: publication.title ?? model.getDataValue('title'),
            description: publication.description ?? model.getDataValue('description'),
            is_active: publication.is_active ?? model.getDataValue('is_active'),
        });
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async delete(id) {
        const model = await publication_1.default.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? publication_1.default.build());
    }
}
exports.default = PublicationRepository;
//# sourceMappingURL=repository.js.map