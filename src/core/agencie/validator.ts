import agencieSchema from "../../schemas/agencie";
import AgencieEntity from "./entity";
import { IAgencieValidator } from "./interfaces";

export default class AgencieValidator implements IAgencieValidator {
    private readonly schema = agencieSchema;

    constructor(){}

    validate(data: Record<string, unknown>, partial: boolean): AgencieEntity {
        const validated = (
            partial ? 
            this.schema.partial().parse(data) : 
            this.schema.parse(data)
        );
        return new AgencieEntity(
            null,
            validated.name ?? null,
			validated.banner ?? null,
			validated.location ?? null,
			validated.phone ?? null,
			validated.has_gab ?? null,
			validated.region_id ?? null,
			validated.service_ids ?? null,
			validated.is_active ?? null,
			null,
            null,
            null
        );
    }
}