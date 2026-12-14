import { Request, Response, Router } from "express";
import { httpStatus } from "node-http-exceptions";

import config from "../config";
import CONSTS from "../constants";
import checkIntegerId from "../middlewares/check-integer-id";
import { checkAuthUser } from "../middlewares/check-auth-user";
import PopupEntity from "../core/popup/entity";
import PopupFactory from "../core/popup/factory";
import PopupSerializer from "../core/popup/serializer";
import PopupRepository from "../core/popup/repository";
import PopupValidator from "../core/popup/validator";
import PopupService from "../core/popup/service";

const ENDPOINT = `${config.apiPrefix}/popups`;
const popupRouter = Router();
const popupValidator = new PopupValidator;
const popupSerializer = new PopupSerializer;
const popupService = new PopupService(
    new PopupRepository(new PopupFactory)
);

popupRouter.get(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const page = Number(req.query['page']) || null;
    const [popups, meta] = (
        page ?
        await popupService.getPaginated(
            page, CONSTS.MAX_PAGE_SIZE
        ) :
        [await popupService.getAll(), {}]
    );
    const data = popupSerializer.serializeMany(
        popups as PopupEntity[]
    );
    const response = {
        data,
        ...meta,
        success: true,
    }

    return res.status(httpStatus.OK).send(response);
});

popupRouter.post(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const validated = popupValidator.validate(
        req.body || {}, false
    );
    const popup = await popupService.save(validated);
    const data = popupSerializer.serialize(popup);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.CREATED).send(response);

});

popupRouter.get(
    `${ENDPOINT}/:id`,
    checkIntegerId, 
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const popup = await popupService.findById(id);
    const data = popupSerializer.serialize(popup);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.OK).send(response);
});

popupRouter.put(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const validated = popupValidator.validate(
        req.body || {}, true
    );
    const popup = await popupService.update(
        id, validated
    );
    const data = popupSerializer.serialize(popup);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.ACCEPTED).send(response);
});

popupRouter.delete(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {
        
    const id = Number(req.params['id']);
    const popup = await popupService.delete(id);
    const data = popupSerializer.serialize(popup);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.NO_CONTENT).send(response);
});
	
export default popupRouter;