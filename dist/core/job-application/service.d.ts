import JobApplicationEntity from "./entity";
import { IJobApplicationRepository, IJobApplicationService } from "./interfaces";
export default class JobApplicationService implements IJobApplicationService {
    private readonly repository;
    constructor(repository: IJobApplicationRepository);
    getAll(): Promise<JobApplicationEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(JobApplicationEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<JobApplicationEntity>;
    save(validated: JobApplicationEntity): Promise<JobApplicationEntity>;
    update(id: number, validated: JobApplicationEntity): Promise<JobApplicationEntity>;
    delete(id: number): Promise<JobApplicationEntity>;
}
//# sourceMappingURL=service.d.ts.map