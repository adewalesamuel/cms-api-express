import { Request, Response, Router } from "express";
import { httpStatus } from "node-http-exceptions";

import config from "../config";
import CONSTS from "../constants";
import checkIntegerId from "../middlewares/check-integer-id";
import { checkAuthUser } from "../middlewares/check-auth-user";
import BlogCategorieEntity from "../core/blog-categorie/entity";
import BlogCategorieFactory from "../core/blog-categorie/factory";
import BlogCategorieSerializer from "../core/blog-categorie/serializer";
import BlogCategorieRepository from "../core/blog-categorie/repository";
import BlogCategorieValidator from "../core/blog-categorie/validator";
import BlogCategorieService from "../core/blog-categorie/service";

const ENDPOINT = `${config.apiPrefix}/blog-categories`;
const blogCategorieRouter = Router();
const blogCategorieValidator = new BlogCategorieValidator;
const blogCategorieSerializer = new BlogCategorieSerializer;
const blogCategorieService = new BlogCategorieService(
    new BlogCategorieRepository(new BlogCategorieFactory)
);

blogCategorieRouter.get(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const page = Number(req.query['page']) || null;
    const [blogCategories, meta] = (
        page ?
        await blogCategorieService.getPaginated(
            page, CONSTS.MAX_PAGE_SIZE
        ) :
        [await blogCategorieService.getAll(), {}]
    );
    const data = blogCategorieSerializer.serializeMany(
        blogCategories as BlogCategorieEntity[]
    );
    const response = {
        data,
        ...meta,
        success: true,
    }

    return res.status(httpStatus.OK).send(response);
});

blogCategorieRouter.post(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const validated = blogCategorieValidator.validate(
        req.body || {}, false
    );
    const blogCategorie = await blogCategorieService.save(validated);
    const data = blogCategorieSerializer.serialize(blogCategorie);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.CREATED).send(response);

});

blogCategorieRouter.get(
    `${ENDPOINT}/:id`,
    checkIntegerId, 
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const blogCategorie = await blogCategorieService.findById(id);
    const data = blogCategorieSerializer.serialize(blogCategorie);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.OK).send(response);
});

blogCategorieRouter.put(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const validated = blogCategorieValidator.validate(
        req.body || {}, true
    );
    const blogCategorie = await blogCategorieService.update(
        id, validated
    );
    const data = blogCategorieSerializer.serialize(blogCategorie);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.ACCEPTED).send(response);
});

blogCategorieRouter.delete(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {
        
    const id = Number(req.params['id']);
    const blogCategorie = await blogCategorieService.delete(id);
    const data = blogCategorieSerializer.serialize(blogCategorie);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.NO_CONTENT).send(response);
});
	
export default blogCategorieRouter;