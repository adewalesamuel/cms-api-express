"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const media_1 = __importDefault(require("../../models/media"));
class MediaRepository {
    factory;
    constructor(factory) {
        this.factory = factory;
    }
    async getAll() {
        const models = await media_1.default.findAll();
        return models.map(this.factory.modelToEntity);
    }
    async getPaginated(page, pageSize) {
        const { max, ceil } = Math;
        const { count, rows } = await media_1.default.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const medias = rows.map(this.factory.modelToEntity);
        const metaData = {
            current_page: page,
            last_page: max(1, ceil(count / pageSize)),
            per_page: pageSize,
            current_length: rows.length,
            total: count,
        };
        return [medias, metaData];
    }
    async getById(id) {
        const model = await media_1.default.findByPk(id);
        if (!model)
            return null;
        return this.factory.modelToEntity(model);
    }
    async save(media) {
        const model = this.factory.entityToModel(media);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async update(id, media) {
        const model = await media_1.default.findByPk(id);
        if (!model)
            return media;
        model.set({
            kind: media.kind ?? model.getDataValue('kind'),
            original_name: media.original_name ?? model.getDataValue('original_name'),
            mime_type: media.mime_type ?? model.getDataValue('mime_type'),
            size_in_bytes: media.size_in_bytes ?? model.getDataValue('size_in_bytes'),
            url: media.url ?? model.getDataValue('url'),
        });
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async delete(id) {
        const model = await media_1.default.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? media_1.default.build());
    }
}
exports.default = MediaRepository;
//# sourceMappingURL=repository.js.map