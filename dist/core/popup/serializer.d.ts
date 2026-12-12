import PopupEntity from "./entity";
import { IPopupSeriaizer } from "./interfaces";
export default class PopupSerializer implements IPopupSeriaizer {
    constructor();
    serialize(popup: PopupEntity): Record<string, unknown>;
    serializeMany(popups: PopupEntity[]): Record<string, unknown>[];
}
//# sourceMappingURL=serializer.d.ts.map