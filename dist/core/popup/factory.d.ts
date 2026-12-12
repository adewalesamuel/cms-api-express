import Popup from "../../models/popup";
import PopupEntity from "./entity";
import { IPopupFactory } from "./interfaces";
export default class PopupFactory implements IPopupFactory {
    constructor();
    entityToModel(popup: PopupEntity): Popup;
    modelToEntity(model: Popup): PopupEntity;
}
//# sourceMappingURL=factory.d.ts.map