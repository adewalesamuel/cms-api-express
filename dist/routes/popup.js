"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const node_http_exceptions_1 = require("node-http-exceptions");
const config_1 = __importDefault(require("../config"));
const constants_1 = __importDefault(require("../constants"));
const factory_1 = __importDefault(require("../core/popup/factory"));
const serializer_1 = __importDefault(require("../core/popup/serializer"));
const repository_1 = __importDefault(require("../core/popup/repository"));
const validator_1 = __importDefault(require("../core/popup/validator"));
const service_1 = __importDefault(require("../core/popup/service"));
const check_integer_id_1 = __importDefault(require("../middlewares/check-integer-id"));
const ENDPOINT = `${config_1.default.apiPrefix}/popups`;
const popupRouter = (0, express_1.Router)();
const popupValidator = new validator_1.default();
const popupSerializer = new serializer_1.default();
const popupService = new service_1.default(new repository_1.default(new factory_1.default()));
popupRouter.get(`${ENDPOINT}`, async (req, res) => {
    const page = Number(req.query['page']) || null;
    const [popups, meta] = (page ?
        await popupService.getPaginated(page, constants_1.default.MAX_PAGE_SIZE) :
        [await popupService.getAll(), {}]);
    const data = popupSerializer.serializeMany(popups);
    const response = {
        data,
        ...meta,
        success: true,
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
popupRouter.post(`${ENDPOINT}`, async (req, res) => {
    const validated = popupValidator.validate(req.body || {}, false);
    const popup = await popupService.save(validated);
    const data = popupSerializer.serialize(popup);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.CREATED).send(response);
});
popupRouter.get(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const popup = await popupService.findById(id);
    const data = popupSerializer.serialize(popup);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
popupRouter.put(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const validated = popupValidator.validate(req.body || {}, true);
    const popup = await popupService.update(id, validated);
    const data = popupSerializer.serialize(popup);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.ACCEPTED).send(response);
});
popupRouter.delete(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const popup = await popupService.delete(id);
    const data = popupSerializer.serialize(popup);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.NO_CONTENT).send(response);
});
exports.default = popupRouter;
//# sourceMappingURL=popup.js.map