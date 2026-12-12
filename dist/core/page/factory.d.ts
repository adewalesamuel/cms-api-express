import Page from "../../models/page";
import PageEntity from "./entity";
import { IPageFactory } from "./interfaces";
export default class PageFactory implements IPageFactory {
    constructor();
    entityToModel(page: PageEntity): Page;
    modelToEntity(model: Page): PageEntity;
}
//# sourceMappingURL=factory.d.ts.map