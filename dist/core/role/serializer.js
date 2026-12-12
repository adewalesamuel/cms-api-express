"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class RoleSerializer {
    constructor() { }
    serialize(role) {
        return {
            id: role.id,
            label: role.label,
            permission_ids: role.permission_ids,
            is_active: role.is_active,
        };
    }
    serializeMany(roles) {
        return roles.map(this.serialize);
    }
}
exports.default = RoleSerializer;
//# sourceMappingURL=serializer.js.map