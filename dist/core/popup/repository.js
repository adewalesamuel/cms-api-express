"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const popup_1 = __importDefault(require("../../models/popup"));
class PopupRepository {
    factory;
    constructor(factory) {
        this.factory = factory;
    }
    async getAll() {
        const models = await popup_1.default.findAll();
        return models.map(this.factory.modelToEntity);
    }
    async getPaginated(page, pageSize) {
        const { max, ceil } = Math;
        const { count, rows } = await popup_1.default.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const popups = rows.map(this.factory.modelToEntity);
        const metaData = {
            current_page: page,
            last_page: max(1, ceil(count / pageSize)),
            per_page: pageSize,
            current_length: rows.length,
            total: count,
        };
        return [popups, metaData];
    }
    async getById(id) {
        const model = await popup_1.default.findByPk(id);
        if (!model)
            return null;
        return this.factory.modelToEntity(model);
    }
    async save(popup) {
        const model = this.factory.entityToModel(popup);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async update(id, popup) {
        const model = await popup_1.default.findByPk(id);
        if (!model)
            return popup;
        model.set({
            page_id: popup.page_id ?? model.getDataValue('page_id'),
            title: popup.title ?? model.getDataValue('title'),
            content_type: popup.content_type ?? model.getDataValue('content_type'),
            media_url: popup.media_url ?? model.getDataValue('media_url'),
            link_url: popup.link_url ?? model.getDataValue('link_url'),
            starts_at: popup.starts_at ?? model.getDataValue('starts_at'),
            ends_at: popup.ends_at ?? model.getDataValue('ends_at'),
            is_active: popup.is_active ?? model.getDataValue('is_active'),
        });
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async delete(id) {
        const model = await popup_1.default.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? popup_1.default.build());
    }
}
exports.default = PopupRepository;
//# sourceMappingURL=repository.js.map