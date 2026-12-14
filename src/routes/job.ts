import { Request, Response, Router } from "express";
import { httpStatus } from "node-http-exceptions";

import config from "../config";
import CONSTS from "../constants";
import checkIntegerId from "../middlewares/check-integer-id";
import { checkAuthUser } from "../middlewares/check-auth-user";
import JobEntity from "../core/job/entity";
import JobFactory from "../core/job/factory";
import JobSerializer from "../core/job/serializer";
import JobRepository from "../core/job/repository";
import JobValidator from "../core/job/validator";
import JobService from "../core/job/service";

const ENDPOINT = `${config.apiPrefix}/jobs`;
const jobRouter = Router();
const jobValidator = new JobValidator;
const jobSerializer = new JobSerializer;
const jobService = new JobService(
    new JobRepository(new JobFactory)
);

jobRouter.get(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const page = Number(req.query['page']) || null;
    const [jobs, meta] = (
        page ?
        await jobService.getPaginated(
            page, CONSTS.MAX_PAGE_SIZE
        ) :
        [await jobService.getAll(), {}]
    );
    const data = jobSerializer.serializeMany(
        jobs as JobEntity[]
    );
    const response = {
        data,
        ...meta,
        success: true,
    }

    return res.status(httpStatus.OK).send(response);
});

jobRouter.post(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const validated = jobValidator.validate(
        req.body || {}, false
    );
    const job = await jobService.save(validated);
    const data = jobSerializer.serialize(job);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.CREATED).send(response);

});

jobRouter.get(
    `${ENDPOINT}/:id`,
    checkIntegerId, 
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const job = await jobService.findById(id);
    const data = jobSerializer.serialize(job);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.OK).send(response);
});

jobRouter.put(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const validated = jobValidator.validate(
        req.body || {}, true
    );
    const job = await jobService.update(
        id, validated
    );
    const data = jobSerializer.serialize(job);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.ACCEPTED).send(response);
});

jobRouter.delete(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {
        
    const id = Number(req.params['id']);
    const job = await jobService.delete(id);
    const data = jobSerializer.serialize(job);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.NO_CONTENT).send(response);
});
	
export default jobRouter;