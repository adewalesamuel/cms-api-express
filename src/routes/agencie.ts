import { Request, Response, Router } from "express";
import { httpStatus } from "node-http-exceptions";

import config from "../config";
import CONSTS from "../constants";
import checkIntegerId from "../middlewares/check-integer-id";
import { checkAuthUser } from "../middlewares/check-auth-user";
import AgencieEntity from "../core/agencie/entity";
import AgencieFactory from "../core/agencie/factory";
import AgencieSerializer from "../core/agencie/serializer";
import AgencieRepository from "../core/agencie/repository";
import AgencieValidator from "../core/agencie/validator";
import AgencieService from "../core/agencie/service";

const ENDPOINT = `${config.apiPrefix}/agencies`;
const agencieRouter = Router();
const agencieValidator = new AgencieValidator;
const agencieSerializer = new AgencieSerializer;
const agencieService = new AgencieService(
    new AgencieRepository(new AgencieFactory)
);

agencieRouter.get(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const page = Number(req.query['page']) || null;
    const [agencies, meta] = (
        page ?
        await agencieService.getPaginated(
            page, CONSTS.MAX_PAGE_SIZE
        ) :
        [await agencieService.getAll(), {}]
    );
    const data = agencieSerializer.serializeMany(
        agencies as AgencieEntity[]
    );
    const response = {
        data,
        ...meta,
        success: true,
    }

    return res.status(httpStatus.OK).send(response);
});

agencieRouter.post(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const validated = agencieValidator.validate(
        req.body || {}, false
    );
    const agencie = await agencieService.save(validated);
    const data = agencieSerializer.serialize(agencie);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.CREATED).send(response);

});

agencieRouter.get(
    `${ENDPOINT}/:id`,
    checkIntegerId, 
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const agencie = await agencieService.findById(id);
    const data = agencieSerializer.serialize(agencie);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.OK).send(response);
});

agencieRouter.put(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const validated = agencieValidator.validate(
        req.body || {}, true
    );
    const agencie = await agencieService.update(
        id, validated
    );
    const data = agencieSerializer.serialize(agencie);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.ACCEPTED).send(response);
});

agencieRouter.delete(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {
        
    const id = Number(req.params['id']);
    const agencie = await agencieService.delete(id);
    const data = agencieSerializer.serialize(agencie);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.NO_CONTENT).send(response);
});
	
export default agencieRouter;