import JobOfferEntity from "./entity";
import { IJobOfferRepository, IJobOfferService } from "./interfaces";
export default class JobOfferService implements IJobOfferService {
    private readonly repository;
    constructor(repository: IJobOfferRepository);
    getAll(): Promise<JobOfferEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(JobOfferEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<JobOfferEntity>;
    save(validated: JobOfferEntity): Promise<JobOfferEntity>;
    update(id: number, validated: JobOfferEntity): Promise<JobOfferEntity>;
    delete(id: number): Promise<JobOfferEntity>;
}
//# sourceMappingURL=service.d.ts.map