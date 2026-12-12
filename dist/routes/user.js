"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const node_http_exceptions_1 = require("node-http-exceptions");
const config_1 = __importDefault(require("../config"));
const constants_1 = __importDefault(require("../constants"));
const factory_1 = __importDefault(require("../core/user/factory"));
const serializer_1 = __importDefault(require("../core/user/serializer"));
const repository_1 = __importDefault(require("../core/user/repository"));
const validator_1 = __importDefault(require("../core/user/validator"));
const service_1 = __importDefault(require("../core/user/service"));
const check_integer_id_1 = __importDefault(require("../middlewares/check-integer-id"));
const ENDPOINT = `${config_1.default.apiPrefix}/users`;
const userRouter = (0, express_1.Router)();
const userValidator = new validator_1.default();
const userSerializer = new serializer_1.default();
const userService = new service_1.default(new repository_1.default(new factory_1.default()));
userRouter.get(`${ENDPOINT}`, async (req, res) => {
    const page = Number(req.query['page']) || null;
    const [users, meta] = (page ?
        await userService.getPaginated(page, constants_1.default.MAX_PAGE_SIZE) :
        [await userService.getAll(), {}]);
    const data = userSerializer.serializeMany(users);
    const response = {
        data,
        ...meta,
        success: true,
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
userRouter.post(`${ENDPOINT}`, async (req, res) => {
    const validated = userValidator.validate(req.body || {}, false);
    const user = await userService.save(validated);
    const data = userSerializer.serialize(user);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.CREATED).send(response);
});
userRouter.get(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const user = await userService.findById(id);
    const data = userSerializer.serialize(user);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
userRouter.put(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const validated = userValidator.validate(req.body || {}, true);
    const user = await userService.update(id, validated);
    const data = userSerializer.serialize(user);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.ACCEPTED).send(response);
});
userRouter.delete(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const user = await userService.delete(id);
    const data = userSerializer.serialize(user);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.NO_CONTENT).send(response);
});
exports.default = userRouter;
//# sourceMappingURL=user.js.map