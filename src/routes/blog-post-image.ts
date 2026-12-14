import { Request, Response, Router } from "express";
import { httpStatus } from "node-http-exceptions";

import config from "../config";
import CONSTS from "../constants";
import checkIntegerId from "../middlewares/check-integer-id";
import { checkAuthUser } from "../middlewares/check-auth-user";
import BlogPostImageEntity from "../core/blog-post-image/entity";
import BlogPostImageFactory from "../core/blog-post-image/factory";
import BlogPostImageSerializer from "../core/blog-post-image/serializer";
import BlogPostImageRepository from "../core/blog-post-image/repository";
import BlogPostImageValidator from "../core/blog-post-image/validator";
import BlogPostImageService from "../core/blog-post-image/service";

const ENDPOINT = `${config.apiPrefix}/blog-post-images`;
const blogPostImageRouter = Router();
const blogPostImageValidator = new BlogPostImageValidator;
const blogPostImageSerializer = new BlogPostImageSerializer;
const blogPostImageService = new BlogPostImageService(
    new BlogPostImageRepository(new BlogPostImageFactory)
);

blogPostImageRouter.get(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const page = Number(req.query['page']) || null;
    const [blogPostImages, meta] = (
        page ?
        await blogPostImageService.getPaginated(
            page, CONSTS.MAX_PAGE_SIZE
        ) :
        [await blogPostImageService.getAll(), {}]
    );
    const data = blogPostImageSerializer.serializeMany(
        blogPostImages as BlogPostImageEntity[]
    );
    const response = {
        data,
        ...meta,
        success: true,
    }

    return res.status(httpStatus.OK).send(response);
});

blogPostImageRouter.post(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const validated = blogPostImageValidator.validate(
        req.body || {}, false
    );
    const blogPostImage = await blogPostImageService.save(validated);
    const data = blogPostImageSerializer.serialize(blogPostImage);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.CREATED).send(response);

});

blogPostImageRouter.get(
    `${ENDPOINT}/:id`,
    checkIntegerId, 
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const blogPostImage = await blogPostImageService.findById(id);
    const data = blogPostImageSerializer.serialize(blogPostImage);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.OK).send(response);
});

blogPostImageRouter.put(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const validated = blogPostImageValidator.validate(
        req.body || {}, true
    );
    const blogPostImage = await blogPostImageService.update(
        id, validated
    );
    const data = blogPostImageSerializer.serialize(blogPostImage);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.ACCEPTED).send(response);
});

blogPostImageRouter.delete(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {
        
    const id = Number(req.params['id']);
    const blogPostImage = await blogPostImageService.delete(id);
    const data = blogPostImageSerializer.serialize(blogPostImage);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.NO_CONTENT).send(response);
});
	
export default blogPostImageRouter;