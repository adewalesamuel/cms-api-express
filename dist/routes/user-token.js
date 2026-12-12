"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const node_http_exceptions_1 = require("node-http-exceptions");
const config_1 = __importDefault(require("../config"));
const constants_1 = __importDefault(require("../constants"));
const factory_1 = __importDefault(require("../core/user-token/factory"));
const serializer_1 = __importDefault(require("../core/user-token/serializer"));
const repository_1 = __importDefault(require("../core/user-token/repository"));
const validator_1 = __importDefault(require("../core/user-token/validator"));
const service_1 = __importDefault(require("../core/user-token/service"));
const check_integer_id_1 = __importDefault(require("../middlewares/check-integer-id"));
const ENDPOINT = `${config_1.default.apiPrefix}/user-tokens`;
const userTokenRouter = (0, express_1.Router)();
const userTokenValidator = new validator_1.default();
const userTokenSerializer = new serializer_1.default();
const userTokenService = new service_1.default(new repository_1.default(new factory_1.default()));
userTokenRouter.get(`${ENDPOINT}`, async (req, res) => {
    const page = Number(req.query['page']) || null;
    const [userTokens, meta] = (page ?
        await userTokenService.getPaginated(page, constants_1.default.MAX_PAGE_SIZE) :
        [await userTokenService.getAll(), {}]);
    const data = userTokenSerializer.serializeMany(userTokens);
    const response = {
        data,
        ...meta,
        success: true,
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
userTokenRouter.post(`${ENDPOINT}`, async (req, res) => {
    const validated = userTokenValidator.validate(req.body || {}, false);
    const userToken = await userTokenService.save(validated);
    const data = userTokenSerializer.serialize(userToken);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.CREATED).send(response);
});
userTokenRouter.get(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const userToken = await userTokenService.findById(id);
    const data = userTokenSerializer.serialize(userToken);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
userTokenRouter.put(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const validated = userTokenValidator.validate(req.body || {}, true);
    const userToken = await userTokenService.update(id, validated);
    const data = userTokenSerializer.serialize(userToken);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.ACCEPTED).send(response);
});
userTokenRouter.delete(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const userToken = await userTokenService.delete(id);
    const data = userTokenSerializer.serialize(userToken);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.NO_CONTENT).send(response);
});
exports.default = userTokenRouter;
//# sourceMappingURL=user-token.js.map