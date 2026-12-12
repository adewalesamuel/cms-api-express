import jobSchema from "../../schemas/job";
import JobEntity from "./entity";
import { IJobValidator } from "./interfaces";

export default class JobValidator implements IJobValidator {
    private readonly schema = jobSchema;

    constructor(){}

    validate(data: Record<string, unknown>, partial: boolean): JobEntity {
        const validated = (
            partial ? 
            this.schema.partial().parse(data) : 
            this.schema.parse(data)
        );
        return new JobEntity(
            null,
            validated.title ?? null,
			validated.description ?? null,
			validated.is_active ?? null,
			null,
            null,
            null
        );
    }
}