"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class RegionSerializer {
    constructor() { }
    serialize(region) {
        return {
            id: region.id,
            name: region.name,
            is_active: region.is_active,
        };
    }
    serializeMany(regions) {
        return regions.map(this.serialize);
    }
}
exports.default = RegionSerializer;
//# sourceMappingURL=serializer.js.map