"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const blog_categorie_1 = __importDefault(require("../../schemas/blog-categorie"));
const entity_1 = __importDefault(require("./entity"));
class BlogCategorieValidator {
    schema = blog_categorie_1.default;
    constructor() { }
    validate(data, partial) {
        const validated = (partial ?
            this.schema.partial().parse(data) :
            this.schema.parse(data));
        return new entity_1.default(null, validated.slug ?? null, validated.label ?? null, validated.description ?? null, validated.is_active ?? null, null, null, null);
    }
}
exports.default = BlogCategorieValidator;
//# sourceMappingURL=validator.js.map