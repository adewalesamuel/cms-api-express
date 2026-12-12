import { Request, Response, Router } from "express";
import { httpStatus } from "node-http-exceptions";

import config from "../config";
import CONSTS from "../constants";
import BlogPostEntity from "../core/blog-post/entity";
import BlogPostFactory from "../core/blog-post/factory";
import BlogPostSerializer from "../core/blog-post/serializer";
import BlogPostRepository from "../core/blog-post/repository";
import BlogPostValidator from "../core/blog-post/validator";
import BlogPostService from "../core/blog-post/service";
import checkIntegerId from "../middlewares/check-integer-id";

const ENDPOINT = `${config.apiPrefix}/blog-posts`;
const blogPostRouter = Router();
const blogPostValidator = new BlogPostValidator();
const blogPostSerializer = new BlogPostSerializer();
const blogPostService = new BlogPostService(
    new BlogPostRepository(
        new BlogPostFactory()
    )
);

blogPostRouter.get(
    `${ENDPOINT}`, 
    async (req: Request, res: Response) => {

    const page = Number(req.query['page']) || null;
    const [blogPosts, meta] = (
        page ?
        await blogPostService.getPaginated(
            page, CONSTS.MAX_PAGE_SIZE
        ) :
        [await blogPostService.getAll(), {}]
    );
    const data = blogPostSerializer.serializeMany(
        blogPosts as BlogPostEntity[]
    );
    const response = {
        data,
        ...meta,
        success: true,
    }

    return res.status(httpStatus.OK).send(response);
});

blogPostRouter.post(
    `${ENDPOINT}`, 
    async (req: Request, res: Response) => {

    const validated = blogPostValidator.validate(
        req.body || {}, false
    );
    const blogPost = await blogPostService.save(validated);
    const data = blogPostSerializer.serialize(blogPost);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.CREATED).send(response);

});

blogPostRouter.get(
    `${ENDPOINT}/:id`,
    checkIntegerId, 
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const blogPost = await blogPostService.findById(id);
    const data = blogPostSerializer.serialize(blogPost);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.OK).send(response);
});

blogPostRouter.put(
    `${ENDPOINT}/:id`,
    checkIntegerId, 
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const validated = blogPostValidator.validate(
        req.body || {}, true
    );
    const blogPost = await blogPostService.update(
        id, validated
    );
    const data = blogPostSerializer.serialize(blogPost);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.ACCEPTED).send(response);
});

blogPostRouter.delete(
    `${ENDPOINT}/:id`,
    checkIntegerId, 
    async (req: Request, res: Response) => {
        
    const id = Number(req.params['id']);
    const blogPost = await blogPostService.delete(id);
    const data = blogPostSerializer.serialize(blogPost);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.NO_CONTENT).send(response);
});
	
export default blogPostRouter;