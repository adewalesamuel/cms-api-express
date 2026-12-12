"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const node_http_exceptions_1 = require("node-http-exceptions");
const config_1 = __importDefault(require("../config"));
const constants_1 = __importDefault(require("../constants"));
const factory_1 = __importDefault(require("../core/permission/factory"));
const serializer_1 = __importDefault(require("../core/permission/serializer"));
const repository_1 = __importDefault(require("../core/permission/repository"));
const validator_1 = __importDefault(require("../core/permission/validator"));
const service_1 = __importDefault(require("../core/permission/service"));
const check_integer_id_1 = __importDefault(require("../middlewares/check-integer-id"));
const ENDPOINT = `${config_1.default.apiPrefix}/permissions`;
const permissionRouter = (0, express_1.Router)();
const permissionValidator = new validator_1.default();
const permissionSerializer = new serializer_1.default();
const permissionService = new service_1.default(new repository_1.default(new factory_1.default()));
permissionRouter.get(`${ENDPOINT}`, async (req, res) => {
    const page = Number(req.query['page']) || null;
    const [permissions, meta] = (page ?
        await permissionService.getPaginated(page, constants_1.default.MAX_PAGE_SIZE) :
        [await permissionService.getAll(), {}]);
    const data = permissionSerializer.serializeMany(permissions);
    const response = {
        data,
        ...meta,
        success: true,
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
permissionRouter.post(`${ENDPOINT}`, async (req, res) => {
    const validated = permissionValidator.validate(req.body || {}, false);
    const permission = await permissionService.save(validated);
    const data = permissionSerializer.serialize(permission);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.CREATED).send(response);
});
permissionRouter.get(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const permission = await permissionService.findById(id);
    const data = permissionSerializer.serialize(permission);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
permissionRouter.put(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const validated = permissionValidator.validate(req.body || {}, true);
    const permission = await permissionService.update(id, validated);
    const data = permissionSerializer.serialize(permission);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.ACCEPTED).send(response);
});
permissionRouter.delete(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const permission = await permissionService.delete(id);
    const data = permissionSerializer.serialize(permission);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.NO_CONTENT).send(response);
});
exports.default = permissionRouter;
//# sourceMappingURL=permission.js.map