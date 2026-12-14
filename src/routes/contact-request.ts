import { Request, Response, Router } from "express";
import { httpStatus } from "node-http-exceptions";

import config from "../config";
import CONSTS from "../constants";
import checkIntegerId from "../middlewares/check-integer-id";
import { checkAuthUser } from "../middlewares/check-auth-user";
import ContactRequestEntity from "../core/contact-request/entity";
import ContactRequestFactory from "../core/contact-request/factory";
import ContactRequestSerializer from "../core/contact-request/serializer";
import ContactRequestRepository from "../core/contact-request/repository";
import ContactRequestValidator from "../core/contact-request/validator";
import ContactRequestService from "../core/contact-request/service";

const ENDPOINT = `${config.apiPrefix}/contact-requests`;
const contactRequestRouter = Router();
const contactRequestValidator = new ContactRequestValidator;
const contactRequestSerializer = new ContactRequestSerializer;
const contactRequestService = new ContactRequestService(
    new ContactRequestRepository(new ContactRequestFactory)
);

contactRequestRouter.get(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const page = Number(req.query['page']) || null;
    const [contactRequests, meta] = (
        page ?
        await contactRequestService.getPaginated(
            page, CONSTS.MAX_PAGE_SIZE
        ) :
        [await contactRequestService.getAll(), {}]
    );
    const data = contactRequestSerializer.serializeMany(
        contactRequests as ContactRequestEntity[]
    );
    const response = {
        data,
        ...meta,
        success: true,
    }

    return res.status(httpStatus.OK).send(response);
});

contactRequestRouter.post(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const validated = contactRequestValidator.validate(
        req.body || {}, false
    );
    const contactRequest = await contactRequestService.save(validated);
    const data = contactRequestSerializer.serialize(contactRequest);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.CREATED).send(response);

});

contactRequestRouter.get(
    `${ENDPOINT}/:id`,
    checkIntegerId, 
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const contactRequest = await contactRequestService.findById(id);
    const data = contactRequestSerializer.serialize(contactRequest);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.OK).send(response);
});

contactRequestRouter.put(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const validated = contactRequestValidator.validate(
        req.body || {}, true
    );
    const contactRequest = await contactRequestService.update(
        id, validated
    );
    const data = contactRequestSerializer.serialize(contactRequest);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.ACCEPTED).send(response);
});

contactRequestRouter.delete(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {
        
    const id = Number(req.params['id']);
    const contactRequest = await contactRequestService.delete(id);
    const data = contactRequestSerializer.serialize(contactRequest);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.NO_CONTENT).send(response);
});
	
export default contactRequestRouter;