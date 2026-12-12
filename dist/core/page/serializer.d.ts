import PageEntity from "./entity";
import { IPageSeriaizer } from "./interfaces";
export default class PageSerializer implements IPageSeriaizer {
    constructor();
    serialize(page: PageEntity): Record<string, unknown>;
    serializeMany(pages: PageEntity[]): Record<string, unknown>[];
}
//# sourceMappingURL=serializer.d.ts.map