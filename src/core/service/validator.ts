import serviceSchema from "../../schemas/service";
import ServiceEntity from "./entity";
import { IServiceValidator } from "./interfaces";

export default class ServiceValidator implements IServiceValidator {
    private readonly schema = serviceSchema;

    constructor(){}

    validate(data: Record<string, unknown>, partial: boolean): ServiceEntity {
        const validated = (
            partial ? 
            this.schema.partial().parse(data) : 
            this.schema.parse(data)
        );
        return new ServiceEntity(
            null,
            validated.name ?? null,
			validated.icon ?? null,
			validated.is_active ?? null,
			null,
            null,
            null
        );
    }
}