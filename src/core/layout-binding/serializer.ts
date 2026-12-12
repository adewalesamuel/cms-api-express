import LayoutBindingEntity from "./entity";
import { ILayoutBindingSeriaizer } from "./interfaces";

export default class LayoutBindingSerializer implements ILayoutBindingSeriaizer {
    constructor(){}

    serialize(layoutBinding: LayoutBindingEntity): Record<string, unknown> {
        return {
            id: layoutBinding.id,
			layout_type: layoutBinding.layout_type,
			page_id: layoutBinding.page_id,
			section_ids: layoutBinding.section_ids,
			
        };
    }

    serializeMany(layoutBindings: LayoutBindingEntity[]): Record<string, unknown>[] {
        return layoutBindings.map(this.serialize);
    }
}