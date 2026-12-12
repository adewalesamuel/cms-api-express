"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const node_http_exceptions_1 = require("node-http-exceptions");
const config_1 = __importDefault(require("../config"));
const constants_1 = __importDefault(require("../constants"));
const factory_1 = __importDefault(require("../core/agencie/factory"));
const serializer_1 = __importDefault(require("../core/agencie/serializer"));
const repository_1 = __importDefault(require("../core/agencie/repository"));
const validator_1 = __importDefault(require("../core/agencie/validator"));
const service_1 = __importDefault(require("../core/agencie/service"));
const check_integer_id_1 = __importDefault(require("../middlewares/check-integer-id"));
const ENDPOINT = `${config_1.default.apiPrefix}/agencies`;
const agencieRouter = (0, express_1.Router)();
const agencieValidator = new validator_1.default();
const agencieSerializer = new serializer_1.default();
const agencieService = new service_1.default(new repository_1.default(new factory_1.default()));
agencieRouter.get(`${ENDPOINT}`, async (req, res) => {
    const page = Number(req.query['page']) || null;
    const [agencies, meta] = (page ?
        await agencieService.getPaginated(page, constants_1.default.MAX_PAGE_SIZE) :
        [await agencieService.getAll(), {}]);
    const data = agencieSerializer.serializeMany(agencies);
    const response = {
        data,
        ...meta,
        success: true,
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
agencieRouter.post(`${ENDPOINT}`, async (req, res) => {
    const validated = agencieValidator.validate(req.body || {}, false);
    const agencie = await agencieService.save(validated);
    const data = agencieSerializer.serialize(agencie);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.CREATED).send(response);
});
agencieRouter.get(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const agencie = await agencieService.findById(id);
    const data = agencieSerializer.serialize(agencie);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
agencieRouter.put(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const validated = agencieValidator.validate(req.body || {}, true);
    const agencie = await agencieService.update(id, validated);
    const data = agencieSerializer.serialize(agencie);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.ACCEPTED).send(response);
});
agencieRouter.delete(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const agencie = await agencieService.delete(id);
    const data = agencieSerializer.serialize(agencie);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.NO_CONTENT).send(response);
});
exports.default = agencieRouter;
//# sourceMappingURL=agencie.js.map