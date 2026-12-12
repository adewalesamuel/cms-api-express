"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const blog_post_image_1 = __importDefault(require("../../schemas/blog-post-image"));
const entity_1 = __importDefault(require("./entity"));
class BlogPostImageValidator {
    schema = blog_post_image_1.default;
    constructor() { }
    validate(data, partial) {
        const validated = (partial ?
            this.schema.partial().parse(data) :
            this.schema.parse(data));
        return new entity_1.default(null, validated.blog_post_id ?? null, validated.author_name ?? null, validated.author_email ?? null, validated.content ?? null, validated.is_approved ?? null, null, null, null);
    }
}
exports.default = BlogPostImageValidator;
//# sourceMappingURL=validator.js.map