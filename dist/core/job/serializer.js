"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class JobSerializer {
    constructor() { }
    serialize(job) {
        return {
            id: job.id,
            title: job.title,
            description: job.description,
            is_active: job.is_active,
        };
    }
    serializeMany(jobs) {
        return jobs.map(this.serialize);
    }
}
exports.default = JobSerializer;
//# sourceMappingURL=serializer.js.map