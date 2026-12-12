import LayoutBindingEntity from "./entity";
import { ILayoutBindingSeriaizer } from "./interfaces";
export default class LayoutBindingSerializer implements ILayoutBindingSeriaizer {
    constructor();
    serialize(layoutBinding: LayoutBindingEntity): Record<string, unknown>;
    serializeMany(layoutBindings: LayoutBindingEntity[]): Record<string, unknown>[];
}
//# sourceMappingURL=serializer.d.ts.map