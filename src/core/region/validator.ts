import regionSchema from "../../schemas/region";
import RegionEntity from "./entity";
import { IRegionValidator } from "./interfaces";

export default class RegionValidator implements IRegionValidator {
    private readonly schema = regionSchema;

    constructor(){}

    validate(data: Record<string, unknown>, partial: boolean): RegionEntity {
        const validated = (
            partial ? 
            this.schema.partial().parse(data) : 
            this.schema.parse(data)
        );
        return new RegionEntity(
            null,
            validated.name ?? null,
			validated.is_active ?? null,
			null,
            null,
            null
        );
    }
}