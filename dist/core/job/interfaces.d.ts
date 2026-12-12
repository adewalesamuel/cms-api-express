import Job from "../../models/job";
import type JobEntity from "./entity";
export interface IJobFactory {
    entityToModel(user: JobEntity): Job;
    modelToEntity(model: Job): JobEntity;
}
export interface IJobValidator {
    validate(data: Record<string, unknown>, partial: boolean): JobEntity;
}
export interface IJobSeriaizer {
    serialize(job: JobEntity): Record<string, unknown>;
    serializeMany(jobs: JobEntity[]): Record<string, unknown>[];
}
export interface IJobRepository {
    getAll(): Promise<JobEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(JobEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<JobEntity | null>;
    save(job: JobEntity): Promise<JobEntity>;
    update(id: number, job: JobEntity): Promise<JobEntity>;
    delete(id: number): Promise<JobEntity>;
}
export interface IJobService {
    getAll(): Promise<JobEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(JobEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<JobEntity>;
    save(validated: JobEntity): Promise<JobEntity>;
    update(id: number, validated: JobEntity): Promise<JobEntity>;
    delete(id: number): Promise<JobEntity>;
}
//# sourceMappingURL=interfaces.d.ts.map