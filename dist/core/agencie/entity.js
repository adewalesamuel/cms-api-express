"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class AgencieEntity {
    id;
    name;
    banner;
    location;
    phone;
    has_gab;
    region_id;
    service_ids;
    is_active;
    createdAt;
    updatedAt;
    deletedAt;
    constructor(id, name, banner, location, phone, has_gab, region_id, service_ids, is_active, createdAt, updatedAt, deletedAt) {
        this.id = id;
        this.name = name;
        this.banner = banner;
        this.location = location;
        this.phone = phone;
        this.has_gab = has_gab;
        this.region_id = region_id;
        this.service_ids = service_ids;
        this.is_active = is_active;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.deletedAt = deletedAt;
    }
}
exports.default = AgencieEntity;
//# sourceMappingURL=entity.js.map