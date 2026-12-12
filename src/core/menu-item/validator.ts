import menuItemSchema from "../../schemas/menu-item";
import MenuItemEntity from "./entity";
import { IMenuItemValidator } from "./interfaces";

export default class MenuItemValidator implements IMenuItemValidator {
    private readonly schema = menuItemSchema;

    constructor(){}

    validate(data: Record<string, unknown>, partial: boolean): MenuItemEntity {
        const validated = (
            partial ? 
            this.schema.partial().parse(data) : 
            this.schema.parse(data)
        );
        return new MenuItemEntity(
            null,
            validated.menu_id ?? null,
			validated.label ?? null,
			validated.url ?? null,
			validated.sort_order ?? null,
			validated.is_active ?? null,
			null,
            null,
            null
        );
    }
}