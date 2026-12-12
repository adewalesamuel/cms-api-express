"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class FaqEntity {
    id;
    question;
    answer;
    category;
    sort_order;
    is_active;
    createdAt;
    updatedAt;
    deletedAt;
    constructor(id, question, answer, category, sort_order, is_active, createdAt, updatedAt, deletedAt) {
        this.id = id;
        this.question = question;
        this.answer = answer;
        this.category = category;
        this.sort_order = sort_order;
        this.is_active = is_active;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.deletedAt = deletedAt;
    }
}
exports.default = FaqEntity;
//# sourceMappingURL=entity.js.map