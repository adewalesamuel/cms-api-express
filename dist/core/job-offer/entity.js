"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class JobOfferEntity {
    id;
    job_id;
    title;
    location;
    level;
    description;
    employment_type;
    salary;
    publication_date;
    expiration_date;
    is_active;
    createdAt;
    updatedAt;
    deletedAt;
    constructor(id, job_id, title, location, level, description, employment_type, salary, publication_date, expiration_date, is_active, createdAt, updatedAt, deletedAt) {
        this.id = id;
        this.job_id = job_id;
        this.title = title;
        this.location = location;
        this.level = level;
        this.description = description;
        this.employment_type = employment_type;
        this.salary = salary;
        this.publication_date = publication_date;
        this.expiration_date = expiration_date;
        this.is_active = is_active;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.deletedAt = deletedAt;
    }
}
exports.default = JobOfferEntity;
//# sourceMappingURL=entity.js.map