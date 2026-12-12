import MenuItem from "../../models/menu-item";
import MenuItemEntity from "./entity";
import { IMenuItemFactory } from "./interfaces";
export default class MenuItemFactory implements IMenuItemFactory {
    constructor();
    entityToModel(menuItem: MenuItemEntity): MenuItem;
    modelToEntity(model: MenuItem): MenuItemEntity;
}
//# sourceMappingURL=factory.d.ts.map