"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const node_http_exceptions_1 = require("node-http-exceptions");
const config_1 = __importDefault(require("../config"));
const constants_1 = __importDefault(require("../constants"));
const factory_1 = __importDefault(require("../core/role/factory"));
const serializer_1 = __importDefault(require("../core/role/serializer"));
const repository_1 = __importDefault(require("../core/role/repository"));
const validator_1 = __importDefault(require("../core/role/validator"));
const service_1 = __importDefault(require("../core/role/service"));
const check_integer_id_1 = __importDefault(require("../middlewares/check-integer-id"));
const ENDPOINT = `${config_1.default.apiPrefix}/roles`;
const roleRouter = (0, express_1.Router)();
const roleValidator = new validator_1.default();
const roleSerializer = new serializer_1.default();
const roleService = new service_1.default(new repository_1.default(new factory_1.default()));
roleRouter.get(`${ENDPOINT}`, async (req, res) => {
    const page = Number(req.query['page']) || null;
    const [roles, meta] = (page ?
        await roleService.getPaginated(page, constants_1.default.MAX_PAGE_SIZE) :
        [await roleService.getAll(), {}]);
    const data = roleSerializer.serializeMany(roles);
    const response = {
        data,
        ...meta,
        success: true,
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
roleRouter.post(`${ENDPOINT}`, async (req, res) => {
    const validated = roleValidator.validate(req.body || {}, false);
    const role = await roleService.save(validated);
    const data = roleSerializer.serialize(role);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.CREATED).send(response);
});
roleRouter.get(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const role = await roleService.findById(id);
    const data = roleSerializer.serialize(role);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
roleRouter.put(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const validated = roleValidator.validate(req.body || {}, true);
    const role = await roleService.update(id, validated);
    const data = roleSerializer.serialize(role);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.ACCEPTED).send(response);
});
roleRouter.delete(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const role = await roleService.delete(id);
    const data = roleSerializer.serialize(role);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.NO_CONTENT).send(response);
});
exports.default = roleRouter;
//# sourceMappingURL=role.js.map