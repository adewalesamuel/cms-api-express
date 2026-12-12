import Section from "../../models/section";
import SectionEntity from "./entity";
import { ISectionFactory } from "./interfaces";
export default class SectionFactory implements ISectionFactory {
    constructor();
    entityToModel(section: SectionEntity): Section;
    modelToEntity(model: Section): SectionEntity;
}
//# sourceMappingURL=factory.d.ts.map