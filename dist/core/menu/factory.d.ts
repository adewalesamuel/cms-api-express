import Menu from "../../models/menu";
import MenuEntity from "./entity";
import { IMenuFactory } from "./interfaces";
export default class MenuFactory implements IMenuFactory {
    constructor();
    entityToModel(menu: MenuEntity): Menu;
    modelToEntity(model: Menu): MenuEntity;
}
//# sourceMappingURL=factory.d.ts.map