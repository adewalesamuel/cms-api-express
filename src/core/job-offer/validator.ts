import jobOfferSchema from "../../schemas/job-offer";
import JobOfferEntity from "./entity";
import { IJobOfferValidator } from "./interfaces";

export default class JobOfferValidator implements IJobOfferValidator {
    private readonly schema = jobOfferSchema;

    constructor(){}

    validate(data: Record<string, unknown>, partial: boolean): JobOfferEntity {
        const validated = (
            partial ? 
            this.schema.partial().parse(data) : 
            this.schema.parse(data)
        );
        return new JobOfferEntity(
            null,
            validated.job_id ?? null,
			validated.title ?? null,
			validated.location ?? null,
			validated.level ?? null,
			validated.description ?? null,
			validated.employment_type ?? null,
			validated.salary ?? null,
			validated.publication_date?.toLocaleDateString() || null,
			validated.expiration_date?.toLocaleDateString() || null,
			validated.is_active ?? null,
			null,
            null,
            null
        );
    }
}