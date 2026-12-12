import JobEntity from "./entity";
import { IJobSeriaizer } from "./interfaces";

export default class JobSerializer implements IJobSeriaizer {
    constructor(){}

    serialize(job: JobEntity): Record<string, unknown> {
        return {
            id: job.id,
			title: job.title,
			description: job.description,
			is_active: job.is_active,
			
        };
    }

    serializeMany(jobs: JobEntity[]): Record<string, unknown>[] {
        return jobs.map(this.serialize);
    }
}