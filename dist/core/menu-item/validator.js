"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const menu_item_1 = __importDefault(require("../../schemas/menu-item"));
const entity_1 = __importDefault(require("./entity"));
class MenuItemValidator {
    schema = menu_item_1.default;
    constructor() { }
    validate(data, partial) {
        const validated = (partial ?
            this.schema.partial().parse(data) :
            this.schema.parse(data));
        return new entity_1.default(null, validated.menu_id ?? null, validated.label ?? null, validated.url ?? null, validated.sort_order ?? null, validated.is_active ?? null, null, null, null);
    }
}
exports.default = MenuItemValidator;
//# sourceMappingURL=validator.js.map