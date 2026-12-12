import { IJobApplicationFactory, IJobApplicationRepository } from "./interfaces";
import JobApplicationEntity from "./entity";
export default class JobApplicationRepository implements IJobApplicationRepository {
    private readonly factory;
    constructor(factory: IJobApplicationFactory);
    getAll(): Promise<JobApplicationEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(JobApplicationEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<JobApplicationEntity | null>;
    save(jobApplication: JobApplicationEntity): Promise<JobApplicationEntity>;
    update(id: number, jobApplication: JobApplicationEntity): Promise<JobApplicationEntity>;
    delete(id: number): Promise<JobApplicationEntity>;
}
//# sourceMappingURL=repository.d.ts.map