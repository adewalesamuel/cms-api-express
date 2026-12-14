import { Request, Response, Router } from "express";
import { httpStatus } from "node-http-exceptions";

import config from "../config";
import CONSTS from "../constants";
import checkIntegerId from "../middlewares/check-integer-id";
import { checkAuthUser } from "../middlewares/check-auth-user";
import FaqEntity from "../core/faq/entity";
import FaqFactory from "../core/faq/factory";
import FaqSerializer from "../core/faq/serializer";
import FaqRepository from "../core/faq/repository";
import FaqValidator from "../core/faq/validator";
import FaqService from "../core/faq/service";

const ENDPOINT = `${config.apiPrefix}/faqs`;
const faqRouter = Router();
const faqValidator = new FaqValidator;
const faqSerializer = new FaqSerializer;
const faqService = new FaqService(
    new FaqRepository(new FaqFactory)
);

faqRouter.get(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const page = Number(req.query['page']) || null;
    const [faqs, meta] = (
        page ?
        await faqService.getPaginated(
            page, CONSTS.MAX_PAGE_SIZE
        ) :
        [await faqService.getAll(), {}]
    );
    const data = faqSerializer.serializeMany(
        faqs as FaqEntity[]
    );
    const response = {
        data,
        ...meta,
        success: true,
    }

    return res.status(httpStatus.OK).send(response);
});

faqRouter.post(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const validated = faqValidator.validate(
        req.body || {}, false
    );
    const faq = await faqService.save(validated);
    const data = faqSerializer.serialize(faq);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.CREATED).send(response);

});

faqRouter.get(
    `${ENDPOINT}/:id`,
    checkIntegerId, 
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const faq = await faqService.findById(id);
    const data = faqSerializer.serialize(faq);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.OK).send(response);
});

faqRouter.put(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const validated = faqValidator.validate(
        req.body || {}, true
    );
    const faq = await faqService.update(
        id, validated
    );
    const data = faqSerializer.serialize(faq);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.ACCEPTED).send(response);
});

faqRouter.delete(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {
        
    const id = Number(req.params['id']);
    const faq = await faqService.delete(id);
    const data = faqSerializer.serialize(faq);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.NO_CONTENT).send(response);
});
	
export default faqRouter;