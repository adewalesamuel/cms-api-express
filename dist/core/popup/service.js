"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const node_http_exceptions_1 = require("node-http-exceptions");
class PopupService {
    repository;
    constructor(repository) {
        this.repository = repository;
    }
    async getAll() {
        return await this.repository.getAll();
    }
    async getPaginated(page, pageSize) {
        return await this.repository.getPaginated(page, pageSize);
    }
    async findById(id) {
        const popup = await this.repository.getById(id);
        if (!popup) {
            throw new node_http_exceptions_1.NotFoundException('popup not found');
        }
        return popup;
    }
    async save(validated) {
        return await this.repository.save(validated);
    }
    async update(id, validated) {
        await this.findById(id);
        return await this.repository.update(id, validated);
    }
    async delete(id) {
        await this.findById(id);
        return await this.repository.delete(id);
    }
}
exports.default = PopupService;
//# sourceMappingURL=service.js.map