import JobApplication from "../../models/job-application";
import type JobApplicationEntity from "./entity";
export interface IJobApplicationFactory {
    entityToModel(user: JobApplicationEntity): JobApplication;
    modelToEntity(model: JobApplication): JobApplicationEntity;
}
export interface IJobApplicationValidator {
    validate(data: Record<string, unknown>, partial: boolean): JobApplicationEntity;
}
export interface IJobApplicationSeriaizer {
    serialize(jobApplication: JobApplicationEntity): Record<string, unknown>;
    serializeMany(jobApplications: JobApplicationEntity[]): Record<string, unknown>[];
}
export interface IJobApplicationRepository {
    getAll(): Promise<JobApplicationEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(JobApplicationEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<JobApplicationEntity | null>;
    save(jobApplication: JobApplicationEntity): Promise<JobApplicationEntity>;
    update(id: number, jobApplication: JobApplicationEntity): Promise<JobApplicationEntity>;
    delete(id: number): Promise<JobApplicationEntity>;
}
export interface IJobApplicationService {
    getAll(): Promise<JobApplicationEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(JobApplicationEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<JobApplicationEntity>;
    save(validated: JobApplicationEntity): Promise<JobApplicationEntity>;
    update(id: number, validated: JobApplicationEntity): Promise<JobApplicationEntity>;
    delete(id: number): Promise<JobApplicationEntity>;
}
//# sourceMappingURL=interfaces.d.ts.map