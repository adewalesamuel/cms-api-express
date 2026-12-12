import SectionEntity from "./entity";
import { ISectionSeriaizer } from "./interfaces";
export default class SectionSerializer implements ISectionSeriaizer {
    constructor();
    serialize(section: SectionEntity): Record<string, unknown>;
    serializeMany(sections: SectionEntity[]): Record<string, unknown>[];
}
//# sourceMappingURL=serializer.d.ts.map