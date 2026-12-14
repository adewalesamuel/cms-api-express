import { Request, Response, Router } from "express";
import { httpStatus } from "node-http-exceptions";

import config from "../config";
import CONSTS from "../constants";
import checkIntegerId from "../middlewares/check-integer-id";
import { checkAuthUser } from "../middlewares/check-auth-user";
import JobOfferEntity from "../core/job-offer/entity";
import JobOfferFactory from "../core/job-offer/factory";
import JobOfferSerializer from "../core/job-offer/serializer";
import JobOfferRepository from "../core/job-offer/repository";
import JobOfferValidator from "../core/job-offer/validator";
import JobOfferService from "../core/job-offer/service";

const ENDPOINT = `${config.apiPrefix}/job-offers`;
const jobOfferRouter = Router();
const jobOfferValidator = new JobOfferValidator;
const jobOfferSerializer = new JobOfferSerializer;
const jobOfferService = new JobOfferService(
    new JobOfferRepository(new JobOfferFactory)
);

jobOfferRouter.get(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const page = Number(req.query['page']) || null;
    const [jobOffers, meta] = (
        page ?
        await jobOfferService.getPaginated(
            page, CONSTS.MAX_PAGE_SIZE
        ) :
        [await jobOfferService.getAll(), {}]
    );
    const data = jobOfferSerializer.serializeMany(
        jobOffers as JobOfferEntity[]
    );
    const response = {
        data,
        ...meta,
        success: true,
    }

    return res.status(httpStatus.OK).send(response);
});

jobOfferRouter.post(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const validated = jobOfferValidator.validate(
        req.body || {}, false
    );
    const jobOffer = await jobOfferService.save(validated);
    const data = jobOfferSerializer.serialize(jobOffer);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.CREATED).send(response);

});

jobOfferRouter.get(
    `${ENDPOINT}/:id`,
    checkIntegerId, 
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const jobOffer = await jobOfferService.findById(id);
    const data = jobOfferSerializer.serialize(jobOffer);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.OK).send(response);
});

jobOfferRouter.put(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const validated = jobOfferValidator.validate(
        req.body || {}, true
    );
    const jobOffer = await jobOfferService.update(
        id, validated
    );
    const data = jobOfferSerializer.serialize(jobOffer);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.ACCEPTED).send(response);
});

jobOfferRouter.delete(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {
        
    const id = Number(req.params['id']);
    const jobOffer = await jobOfferService.delete(id);
    const data = jobOfferSerializer.serialize(jobOffer);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.NO_CONTENT).send(response);
});
	
export default jobOfferRouter;