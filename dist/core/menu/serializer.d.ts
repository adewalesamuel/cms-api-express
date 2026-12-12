import MenuEntity from "./entity";
import { IMenuSeriaizer } from "./interfaces";
export default class MenuSerializer implements IMenuSeriaizer {
    constructor();
    serialize(menu: MenuEntity): Record<string, unknown>;
    serializeMany(menus: MenuEntity[]): Record<string, unknown>[];
}
//# sourceMappingURL=serializer.d.ts.map