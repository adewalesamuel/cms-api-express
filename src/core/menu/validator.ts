import menuSchema from "../../schemas/menu";
import MenuEntity from "./entity";
import { IMenuValidator } from "./interfaces";

export default class MenuValidator implements IMenuValidator {
    private readonly schema = menuSchema;

    constructor(){}

    validate(data: Record<string, unknown>, partial: boolean): MenuEntity {
        const validated = (
            partial ? 
            this.schema.partial().parse(data) : 
            this.schema.parse(data)
        );
        return new MenuEntity(
            null,
            validated.label ?? null,
			validated.slug ?? null,
			validated.is_active ?? null,
			null,
            null,
            null
        );
    }
}