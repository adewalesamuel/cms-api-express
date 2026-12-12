"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const agencie_1 = __importDefault(require("../../schemas/agencie"));
const entity_1 = __importDefault(require("./entity"));
class AgencieValidator {
    schema = agencie_1.default;
    constructor() { }
    validate(data, partial) {
        const validated = (partial ?
            this.schema.partial().parse(data) :
            this.schema.parse(data));
        return new entity_1.default(null, validated.name ?? null, validated.banner ?? null, validated.location ?? null, validated.phone ?? null, validated.has_gab ?? null, validated.region_id ?? null, validated.service_ids ?? null, validated.is_active ?? null, null, null, null);
    }
}
exports.default = AgencieValidator;
//# sourceMappingURL=validator.js.map