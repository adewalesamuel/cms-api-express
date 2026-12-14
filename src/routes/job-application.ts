import { Request, Response, Router } from "express";
import { httpStatus } from "node-http-exceptions";

import config from "../config";
import CONSTS from "../constants";
import checkIntegerId from "../middlewares/check-integer-id";
import { checkAuthUser } from "../middlewares/check-auth-user";
import JobApplicationEntity from "../core/job-application/entity";
import JobApplicationFactory from "../core/job-application/factory";
import JobApplicationSerializer from "../core/job-application/serializer";
import JobApplicationRepository from "../core/job-application/repository";
import JobApplicationValidator from "../core/job-application/validator";
import JobApplicationService from "../core/job-application/service";

const ENDPOINT = `${config.apiPrefix}/job-applications`;
const jobApplicationRouter = Router();
const jobApplicationValidator = new JobApplicationValidator;
const jobApplicationSerializer = new JobApplicationSerializer;
const jobApplicationService = new JobApplicationService(
    new JobApplicationRepository(new JobApplicationFactory)
);

jobApplicationRouter.get(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const page = Number(req.query['page']) || null;
    const [jobApplications, meta] = (
        page ?
        await jobApplicationService.getPaginated(
            page, CONSTS.MAX_PAGE_SIZE
        ) :
        [await jobApplicationService.getAll(), {}]
    );
    const data = jobApplicationSerializer.serializeMany(
        jobApplications as JobApplicationEntity[]
    );
    const response = {
        data,
        ...meta,
        success: true,
    }

    return res.status(httpStatus.OK).send(response);
});

jobApplicationRouter.post(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const validated = jobApplicationValidator.validate(
        req.body || {}, false
    );
    const jobApplication = await jobApplicationService.save(validated);
    const data = jobApplicationSerializer.serialize(jobApplication);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.CREATED).send(response);

});

jobApplicationRouter.get(
    `${ENDPOINT}/:id`,
    checkIntegerId, 
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const jobApplication = await jobApplicationService.findById(id);
    const data = jobApplicationSerializer.serialize(jobApplication);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.OK).send(response);
});

jobApplicationRouter.put(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const validated = jobApplicationValidator.validate(
        req.body || {}, true
    );
    const jobApplication = await jobApplicationService.update(
        id, validated
    );
    const data = jobApplicationSerializer.serialize(jobApplication);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.ACCEPTED).send(response);
});

jobApplicationRouter.delete(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {
        
    const id = Number(req.params['id']);
    const jobApplication = await jobApplicationService.delete(id);
    const data = jobApplicationSerializer.serialize(jobApplication);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.NO_CONTENT).send(response);
});
	
export default jobApplicationRouter;