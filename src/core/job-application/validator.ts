import jobApplicationSchema from "../../schemas/job-application";
import JobApplicationEntity from "./entity";
import { IJobApplicationValidator } from "./interfaces";

export default class JobApplicationValidator implements IJobApplicationValidator {
    private readonly schema = jobApplicationSchema;

    constructor(){}

    validate(data: Record<string, unknown>, partial: boolean): JobApplicationEntity {
        const validated = (
            partial ? 
            this.schema.partial().parse(data) : 
            this.schema.parse(data)
        );
        return new JobApplicationEntity(
            null,
            validated.last_name ?? null,
			validated.first_name ?? null,
			validated.email ?? null,
			validated.phone ?? null,
			validated.job_offer_id ?? null,
			validated.message ?? null,
			validated.cover_letter_url ?? null,
			validated.cv_url ?? null,
			null,
            null,
            null
        );
    }
}