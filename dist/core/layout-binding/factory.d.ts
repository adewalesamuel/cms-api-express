import LayoutBinding from "../../models/layout-binding";
import LayoutBindingEntity from "./entity";
import { ILayoutBindingFactory } from "./interfaces";
export default class LayoutBindingFactory implements ILayoutBindingFactory {
    constructor();
    entityToModel(layoutBinding: LayoutBindingEntity): LayoutBinding;
    modelToEntity(model: LayoutBinding): LayoutBindingEntity;
}
//# sourceMappingURL=factory.d.ts.map