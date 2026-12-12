import Faq from "../../models/faq";
import FaqEntity from "./entity";
import { IFaqFactory } from "./interfaces";
export default class FaqFactory implements IFaqFactory {
    constructor();
    entityToModel(faq: FaqEntity): Faq;
    modelToEntity(model: Faq): FaqEntity;
}
//# sourceMappingURL=factory.d.ts.map