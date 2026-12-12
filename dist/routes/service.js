"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const node_http_exceptions_1 = require("node-http-exceptions");
const config_1 = __importDefault(require("../config"));
const constants_1 = __importDefault(require("../constants"));
const factory_1 = __importDefault(require("../core/service/factory"));
const serializer_1 = __importDefault(require("../core/service/serializer"));
const repository_1 = __importDefault(require("../core/service/repository"));
const validator_1 = __importDefault(require("../core/service/validator"));
const service_1 = __importDefault(require("../core/service/service"));
const check_integer_id_1 = __importDefault(require("../middlewares/check-integer-id"));
const ENDPOINT = `${config_1.default.apiPrefix}/services`;
const serviceRouter = (0, express_1.Router)();
const serviceValidator = new validator_1.default();
const serviceSerializer = new serializer_1.default();
const serviceService = new service_1.default(new repository_1.default(new factory_1.default()));
serviceRouter.get(`${ENDPOINT}`, async (req, res) => {
    const page = Number(req.query['page']) || null;
    const [services, meta] = (page ?
        await serviceService.getPaginated(page, constants_1.default.MAX_PAGE_SIZE) :
        [await serviceService.getAll(), {}]);
    const data = serviceSerializer.serializeMany(services);
    const response = {
        data,
        ...meta,
        success: true,
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
serviceRouter.post(`${ENDPOINT}`, async (req, res) => {
    const validated = serviceValidator.validate(req.body || {}, false);
    const service = await serviceService.save(validated);
    const data = serviceSerializer.serialize(service);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.CREATED).send(response);
});
serviceRouter.get(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const service = await serviceService.findById(id);
    const data = serviceSerializer.serialize(service);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
serviceRouter.put(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const validated = serviceValidator.validate(req.body || {}, true);
    const service = await serviceService.update(id, validated);
    const data = serviceSerializer.serialize(service);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.ACCEPTED).send(response);
});
serviceRouter.delete(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const service = await serviceService.delete(id);
    const data = serviceSerializer.serialize(service);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.NO_CONTENT).send(response);
});
exports.default = serviceRouter;
//# sourceMappingURL=service.js.map