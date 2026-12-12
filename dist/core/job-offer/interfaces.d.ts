import JobOffer from "../../models/job-offer";
import type JobOfferEntity from "./entity";
export interface IJobOfferFactory {
    entityToModel(user: JobOfferEntity): JobOffer;
    modelToEntity(model: JobOffer): JobOfferEntity;
}
export interface IJobOfferValidator {
    validate(data: Record<string, unknown>, partial: boolean): JobOfferEntity;
}
export interface IJobOfferSeriaizer {
    serialize(jobOffer: JobOfferEntity): Record<string, unknown>;
    serializeMany(jobOffers: JobOfferEntity[]): Record<string, unknown>[];
}
export interface IJobOfferRepository {
    getAll(): Promise<JobOfferEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(JobOfferEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<JobOfferEntity | null>;
    save(jobOffer: JobOfferEntity): Promise<JobOfferEntity>;
    update(id: number, jobOffer: JobOfferEntity): Promise<JobOfferEntity>;
    delete(id: number): Promise<JobOfferEntity>;
}
export interface IJobOfferService {
    getAll(): Promise<JobOfferEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(JobOfferEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<JobOfferEntity>;
    save(validated: JobOfferEntity): Promise<JobOfferEntity>;
    update(id: number, validated: JobOfferEntity): Promise<JobOfferEntity>;
    delete(id: number): Promise<JobOfferEntity>;
}
//# sourceMappingURL=interfaces.d.ts.map