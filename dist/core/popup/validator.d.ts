import PopupEntity from "./entity";
import { IPopupValidator } from "./interfaces";
export default class PopupValidator implements IPopupValidator {
    private readonly schema;
    constructor();
    validate(data: Record<string, unknown>, partial: boolean): PopupEntity;
}
//# sourceMappingURL=validator.d.ts.map