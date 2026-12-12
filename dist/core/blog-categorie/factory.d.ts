import BlogCategorie from "../../models/blog-categorie";
import BlogCategorieEntity from "./entity";
import { IBlogCategorieFactory } from "./interfaces";
export default class BlogCategorieFactory implements IBlogCategorieFactory {
    constructor();
    entityToModel(blogCategorie: BlogCategorieEntity): BlogCategorie;
    modelToEntity(model: BlogCategorie): BlogCategorieEntity;
}
//# sourceMappingURL=factory.d.ts.map