import JobEntity from "./entity";
import { IJobRepository, IJobService } from "./interfaces";
export default class JobService implements IJobService {
    private readonly repository;
    constructor(repository: IJobRepository);
    getAll(): Promise<JobEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(JobEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<JobEntity>;
    save(validated: JobEntity): Promise<JobEntity>;
    update(id: number, validated: JobEntity): Promise<JobEntity>;
    delete(id: number): Promise<JobEntity>;
}
//# sourceMappingURL=service.d.ts.map