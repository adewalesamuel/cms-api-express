"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const node_http_exceptions_1 = require("node-http-exceptions");
class UserTokenService {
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
    async getAllByUserId(userId) {
        return await this.repository.getAllByUserId(userId);
    }
    async getPaginatedByUserId(userId, page, pageSize) {
        return (await this.repository.getPaginatedByUserId(userId, page, pageSize));
    }
    async findById(id) {
        const userToken = await this.repository.getById(id);
        if (!userToken) {
            throw new node_http_exceptions_1.NotFoundException('userToken not found');
        }
        return userToken;
    }
    async findByUserId(id, userId) {
        const userToken = await this.repository.getByUserId(id, userId);
        if (!userToken) {
            throw new node_http_exceptions_1.NotFoundException('userToken not found');
        }
        return userToken;
    }
    async save(validated) {
        return await this.repository.save(validated);
    }
    async saveByUserId(validated, userId) {
        validated.user_id = userId;
        return await this.repository.save(validated);
    }
    async update(id, validated) {
        await this.findById(id);
        return await this.repository.update(id, validated);
    }
    async updateByUserId(id, validated, userId) {
        await this.findByUserId(id, userId);
        return await this.repository.update(id, validated);
    }
    async delete(id) {
        await this.findById(id);
        return await this.repository.delete(id);
    }
    async deleteByUserId(id, userId) {
        await this.findByUserId(id, userId);
        return await this.repository.delete(id);
    }
}
exports.default = UserTokenService;
//# sourceMappingURL=service.js.map