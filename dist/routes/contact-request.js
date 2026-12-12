"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const node_http_exceptions_1 = require("node-http-exceptions");
const config_1 = __importDefault(require("../config"));
const constants_1 = __importDefault(require("../constants"));
const factory_1 = __importDefault(require("../core/contact-request/factory"));
const serializer_1 = __importDefault(require("../core/contact-request/serializer"));
const repository_1 = __importDefault(require("../core/contact-request/repository"));
const validator_1 = __importDefault(require("../core/contact-request/validator"));
const service_1 = __importDefault(require("../core/contact-request/service"));
const check_integer_id_1 = __importDefault(require("../middlewares/check-integer-id"));
const ENDPOINT = `${config_1.default.apiPrefix}/contact-requests`;
const contactRequestRouter = (0, express_1.Router)();
const contactRequestValidator = new validator_1.default();
const contactRequestSerializer = new serializer_1.default();
const contactRequestService = new service_1.default(new repository_1.default(new factory_1.default()));
contactRequestRouter.get(`${ENDPOINT}`, async (req, res) => {
    const page = Number(req.query['page']) || null;
    const [contactRequests, meta] = (page ?
        await contactRequestService.getPaginated(page, constants_1.default.MAX_PAGE_SIZE) :
        [await contactRequestService.getAll(), {}]);
    const data = contactRequestSerializer.serializeMany(contactRequests);
    const response = {
        data,
        ...meta,
        success: true,
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
contactRequestRouter.post(`${ENDPOINT}`, async (req, res) => {
    const validated = contactRequestValidator.validate(req.body || {}, false);
    const contactRequest = await contactRequestService.save(validated);
    const data = contactRequestSerializer.serialize(contactRequest);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.CREATED).send(response);
});
contactRequestRouter.get(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const contactRequest = await contactRequestService.findById(id);
    const data = contactRequestSerializer.serialize(contactRequest);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
contactRequestRouter.put(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const validated = contactRequestValidator.validate(req.body || {}, true);
    const contactRequest = await contactRequestService.update(id, validated);
    const data = contactRequestSerializer.serialize(contactRequest);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.ACCEPTED).send(response);
});
contactRequestRouter.delete(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const contactRequest = await contactRequestService.delete(id);
    const data = contactRequestSerializer.serialize(contactRequest);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.NO_CONTENT).send(response);
});
exports.default = contactRequestRouter;
//# sourceMappingURL=contact-request.js.map