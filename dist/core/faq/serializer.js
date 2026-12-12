"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class FaqSerializer {
    constructor() { }
    serialize(faq) {
        return {
            id: faq.id,
            question: faq.question,
            answer: faq.answer,
            category: faq.category,
            sort_order: faq.sort_order,
            is_active: faq.is_active,
        };
    }
    serializeMany(faqs) {
        return faqs.map(this.serialize);
    }
}
exports.default = FaqSerializer;
//# sourceMappingURL=serializer.js.map