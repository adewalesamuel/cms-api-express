"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const product_1 = __importDefault(require("../../schemas/product"));
const entity_1 = __importDefault(require("./entity"));
class ProductValidator {
    schema = product_1.default;
    constructor() { }
    validate(data, partial) {
        const validated = (partial ?
            this.schema.partial().parse(data) :
            this.schema.parse(data));
        return new entity_1.default(null, validated.banner ?? null, validated.title ?? null, validated.description ?? null, validated.is_active ?? null, null, null, null);
    }
}
exports.default = ProductValidator;
//# sourceMappingURL=validator.js.map