"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const node_http_exceptions_1 = require("node-http-exceptions");
const config_1 = __importDefault(require("../config"));
const constants_1 = __importDefault(require("../constants"));
const factory_1 = __importDefault(require("../core/media/factory"));
const serializer_1 = __importDefault(require("../core/media/serializer"));
const repository_1 = __importDefault(require("../core/media/repository"));
const validator_1 = __importDefault(require("../core/media/validator"));
const service_1 = __importDefault(require("../core/media/service"));
const check_integer_id_1 = __importDefault(require("../middlewares/check-integer-id"));
const ENDPOINT = `${config_1.default.apiPrefix}/medias`;
const mediaRouter = (0, express_1.Router)();
const mediaValidator = new validator_1.default();
const mediaSerializer = new serializer_1.default();
const mediaService = new service_1.default(new repository_1.default(new factory_1.default()));
mediaRouter.get(`${ENDPOINT}`, async (req, res) => {
    const page = Number(req.query['page']) || null;
    const [medias, meta] = (page ?
        await mediaService.getPaginated(page, constants_1.default.MAX_PAGE_SIZE) :
        [await mediaService.getAll(), {}]);
    const data = mediaSerializer.serializeMany(medias);
    const response = {
        data,
        ...meta,
        success: true,
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
mediaRouter.post(`${ENDPOINT}`, async (req, res) => {
    const validated = mediaValidator.validate(req.body || {}, false);
    const media = await mediaService.save(validated);
    const data = mediaSerializer.serialize(media);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.CREATED).send(response);
});
mediaRouter.get(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const media = await mediaService.findById(id);
    const data = mediaSerializer.serialize(media);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
mediaRouter.put(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const validated = mediaValidator.validate(req.body || {}, true);
    const media = await mediaService.update(id, validated);
    const data = mediaSerializer.serialize(media);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.ACCEPTED).send(response);
});
mediaRouter.delete(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const media = await mediaService.delete(id);
    const data = mediaSerializer.serialize(media);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.NO_CONTENT).send(response);
});
exports.default = mediaRouter;
//# sourceMappingURL=media.js.map