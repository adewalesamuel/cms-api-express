"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const blog_post_1 = __importDefault(require("../../schemas/blog-post"));
const entity_1 = __importDefault(require("./entity"));
class BlogPostValidator {
    schema = blog_post_1.default;
    constructor() { }
    validate(data, partial) {
        const validated = (partial ?
            this.schema.partial().parse(data) :
            this.schema.parse(data));
        return new entity_1.default(null, validated.user_id ?? null, validated.title ?? null, validated.slug ?? null, validated.excerpt ?? null, validated.content ?? null, validated.published_at?.toLocaleDateString() || null, validated.is_active ?? null, null, null, null, null);
    }
}
exports.default = BlogPostValidator;
//# sourceMappingURL=validator.js.map