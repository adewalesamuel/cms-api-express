"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class PermissionSerializer {
    constructor() { }
    serialize(permission) {
        return {
            id: permission.id,
            label: permission.label,
            is_active: permission.is_active,
        };
    }
    serializeMany(permissions) {
        return permissions.map(this.serialize);
    }
}
exports.default = PermissionSerializer;
//# sourceMappingURL=serializer.js.map