"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class AgencieSerializer {
    constructor() { }
    serialize(agencie) {
        return {
            id: agencie.id,
            name: agencie.name,
            banner: agencie.banner,
            location: agencie.location,
            phone: agencie.phone,
            has_gab: agencie.has_gab,
            region_id: agencie.region_id,
            service_ids: agencie.service_ids,
            is_active: agencie.is_active,
        };
    }
    serializeMany(agencies) {
        return agencies.map(this.serialize);
    }
}
exports.default = AgencieSerializer;
//# sourceMappingURL=serializer.js.map