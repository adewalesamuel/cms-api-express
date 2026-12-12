"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class JobApplicationEntity {
    id;
    last_name;
    first_name;
    email;
    phone;
    job_offer_id;
    message;
    cover_letter_url;
    cv_url;
    createdAt;
    updatedAt;
    deletedAt;
    constructor(id, last_name, first_name, email, phone, job_offer_id, message, cover_letter_url, cv_url, createdAt, updatedAt, deletedAt) {
        this.id = id;
        this.last_name = last_name;
        this.first_name = first_name;
        this.email = email;
        this.phone = phone;
        this.job_offer_id = job_offer_id;
        this.message = message;
        this.cover_letter_url = cover_letter_url;
        this.cv_url = cv_url;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.deletedAt = deletedAt;
    }
}
exports.default = JobApplicationEntity;
//# sourceMappingURL=entity.js.map