import JobEntity from "./entity";
import { IJobSeriaizer } from "./interfaces";
export default class JobSerializer implements IJobSeriaizer {
    constructor();
    serialize(job: JobEntity): Record<string, unknown>;
    serializeMany(jobs: JobEntity[]): Record<string, unknown>[];
}
//# sourceMappingURL=serializer.d.ts.map