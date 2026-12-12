"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const node_http_exceptions_1 = require("node-http-exceptions");
class PublicationService {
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
        const publication = await this.repository.getById(id);
        if (!publication) {
            throw new node_http_exceptions_1.NotFoundException('publication not found');
        }
        return publication;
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
exports.default = PublicationService;
//# sourceMappingURL=service.js.map