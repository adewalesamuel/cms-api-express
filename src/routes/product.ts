import { Request, Response, Router } from "express";
import { httpStatus } from "node-http-exceptions";

import config from "../config";
import CONSTS from "../constants";
import checkIntegerId from "../middlewares/check-integer-id";
import { checkAuthUser } from "../middlewares/check-auth-user";
import ProductEntity from "../core/product/entity";
import ProductFactory from "../core/product/factory";
import ProductSerializer from "../core/product/serializer";
import ProductRepository from "../core/product/repository";
import ProductValidator from "../core/product/validator";
import ProductService from "../core/product/service";

const ENDPOINT = `${config.apiPrefix}/products`;
const productRouter = Router();
const productValidator = new ProductValidator;
const productSerializer = new ProductSerializer;
const productService = new ProductService(
    new ProductRepository(new ProductFactory)
);

productRouter.get(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const page = Number(req.query['page']) || null;
    const [products, meta] = (
        page ?
        await productService.getPaginated(
            page, CONSTS.MAX_PAGE_SIZE
        ) :
        [await productService.getAll(), {}]
    );
    const data = productSerializer.serializeMany(
        products as ProductEntity[]
    );
    const response = {
        data,
        ...meta,
        success: true,
    }

    return res.status(httpStatus.OK).send(response);
});

productRouter.post(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const validated = productValidator.validate(
        req.body || {}, false
    );
    const product = await productService.save(validated);
    const data = productSerializer.serialize(product);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.CREATED).send(response);

});

productRouter.get(
    `${ENDPOINT}/:id`,
    checkIntegerId, 
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const product = await productService.findById(id);
    const data = productSerializer.serialize(product);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.OK).send(response);
});

productRouter.put(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const validated = productValidator.validate(
        req.body || {}, true
    );
    const product = await productService.update(
        id, validated
    );
    const data = productSerializer.serialize(product);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.ACCEPTED).send(response);
});

productRouter.delete(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {
        
    const id = Number(req.params['id']);
    const product = await productService.delete(id);
    const data = productSerializer.serialize(product);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.NO_CONTENT).send(response);
});
	
export default productRouter;