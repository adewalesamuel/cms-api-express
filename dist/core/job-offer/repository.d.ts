import { IJobOfferFactory, IJobOfferRepository } from "./interfaces";
import JobOfferEntity from "./entity";
export default class JobOfferRepository implements IJobOfferRepository {
    private readonly factory;
    constructor(factory: IJobOfferFactory);
    getAll(): Promise<JobOfferEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(JobOfferEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<JobOfferEntity | null>;
    save(jobOffer: JobOfferEntity): Promise<JobOfferEntity>;
    update(id: number, jobOffer: JobOfferEntity): Promise<JobOfferEntity>;
    delete(id: number): Promise<JobOfferEntity>;
}
//# sourceMappingURL=repository.d.ts.map