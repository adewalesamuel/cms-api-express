"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class ServiceSerializer {
    constructor() { }
    serialize(service) {
        return {
            id: service.id,
            name: service.name,
            icon: service.icon,
            is_active: service.is_active,
        };
    }
    serializeMany(services) {
        return services.map(this.serialize);
    }
}
exports.default = ServiceSerializer;
//# sourceMappingURL=serializer.js.map