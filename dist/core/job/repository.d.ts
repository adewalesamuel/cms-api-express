import { IJobFactory, IJobRepository } from "./interfaces";
import JobEntity from "./entity";
export default class JobRepository implements IJobRepository {
    private readonly factory;
    constructor(factory: IJobFactory);
    getAll(): Promise<JobEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(JobEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<JobEntity | null>;
    save(job: JobEntity): Promise<JobEntity>;
    update(id: number, job: JobEntity): Promise<JobEntity>;
    delete(id: number): Promise<JobEntity>;
}
//# sourceMappingURL=repository.d.ts.map