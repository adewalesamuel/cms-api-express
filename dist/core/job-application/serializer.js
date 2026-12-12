"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class JobApplicationSerializer {
    constructor() { }
    serialize(jobApplication) {
        return {
            id: jobApplication.id,
            last_name: jobApplication.last_name,
            first_name: jobApplication.first_name,
            email: jobApplication.email,
            phone: jobApplication.phone,
            job_offer_id: jobApplication.job_offer_id,
            message: jobApplication.message,
            cover_letter_url: jobApplication.cover_letter_url,
            cv_url: jobApplication.cv_url,
        };
    }
    serializeMany(jobApplications) {
        return jobApplications.map(this.serialize);
    }
}
exports.default = JobApplicationSerializer;
//# sourceMappingURL=serializer.js.map