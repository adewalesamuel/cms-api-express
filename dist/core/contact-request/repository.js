"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const contact_request_1 = __importDefault(require("../../models/contact-request"));
class ContactRequestRepository {
    factory;
    constructor(factory) {
        this.factory = factory;
    }
    async getAll() {
        const models = await contact_request_1.default.findAll();
        return models.map(this.factory.modelToEntity);
    }
    async getPaginated(page, pageSize) {
        const { max, ceil } = Math;
        const { count, rows } = await contact_request_1.default.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const contactRequests = rows.map(this.factory.modelToEntity);
        const metaData = {
            current_page: page,
            last_page: max(1, ceil(count / pageSize)),
            per_page: pageSize,
            current_length: rows.length,
            total: count,
        };
        return [contactRequests, metaData];
    }
    async getById(id) {
        const model = await contact_request_1.default.findByPk(id);
        if (!model)
            return null;
        return this.factory.modelToEntity(model);
    }
    async save(contactRequest) {
        const model = this.factory.entityToModel(contactRequest);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async update(id, contactRequest) {
        const model = await contact_request_1.default.findByPk(id);
        if (!model)
            return contactRequest;
        model.set({
            last_name: contactRequest.last_name ?? model.getDataValue('last_name'),
            first_name: contactRequest.first_name ?? model.getDataValue('first_name'),
            email: contactRequest.email ?? model.getDataValue('email'),
            phone: contactRequest.phone ?? model.getDataValue('phone'),
            subject: contactRequest.subject ?? model.getDataValue('subject'),
            message: contactRequest.message ?? model.getDataValue('message'),
            status: contactRequest.status ?? model.getDataValue('status'),
        });
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async delete(id) {
        const model = await contact_request_1.default.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? contact_request_1.default.build());
    }
}
exports.default = ContactRequestRepository;
//# sourceMappingURL=repository.js.map