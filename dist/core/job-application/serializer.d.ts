import JobApplicationEntity from "./entity";
import { IJobApplicationSeriaizer } from "./interfaces";
export default class JobApplicationSerializer implements IJobApplicationSeriaizer {
    constructor();
    serialize(jobApplication: JobApplicationEntity): Record<string, unknown>;
    serializeMany(jobApplications: JobApplicationEntity[]): Record<string, unknown>[];
}
//# sourceMappingURL=serializer.d.ts.map