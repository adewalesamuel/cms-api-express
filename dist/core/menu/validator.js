"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const menu_1 = __importDefault(require("../../schemas/menu"));
const entity_1 = __importDefault(require("./entity"));
class MenuValidator {
    schema = menu_1.default;
    constructor() { }
    validate(data, partial) {
        const validated = (partial ?
            this.schema.partial().parse(data) :
            this.schema.parse(data));
        return new entity_1.default(null, validated.label ?? null, validated.slug ?? null, validated.is_active ?? null, null, null, null);
    }
}
exports.default = MenuValidator;
//# sourceMappingURL=validator.js.map