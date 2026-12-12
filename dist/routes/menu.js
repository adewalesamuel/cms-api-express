"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const node_http_exceptions_1 = require("node-http-exceptions");
const config_1 = __importDefault(require("../config"));
const constants_1 = __importDefault(require("../constants"));
const factory_1 = __importDefault(require("../core/menu/factory"));
const serializer_1 = __importDefault(require("../core/menu/serializer"));
const repository_1 = __importDefault(require("../core/menu/repository"));
const validator_1 = __importDefault(require("../core/menu/validator"));
const service_1 = __importDefault(require("../core/menu/service"));
const check_integer_id_1 = __importDefault(require("../middlewares/check-integer-id"));
const ENDPOINT = `${config_1.default.apiPrefix}/menus`;
const menuRouter = (0, express_1.Router)();
const menuValidator = new validator_1.default();
const menuSerializer = new serializer_1.default();
const menuService = new service_1.default(new repository_1.default(new factory_1.default()));
menuRouter.get(`${ENDPOINT}`, async (req, res) => {
    const page = Number(req.query['page']) || null;
    const [menus, meta] = (page ?
        await menuService.getPaginated(page, constants_1.default.MAX_PAGE_SIZE) :
        [await menuService.getAll(), {}]);
    const data = menuSerializer.serializeMany(menus);
    const response = {
        data,
        ...meta,
        success: true,
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
menuRouter.post(`${ENDPOINT}`, async (req, res) => {
    const validated = menuValidator.validate(req.body || {}, false);
    const menu = await menuService.save(validated);
    const data = menuSerializer.serialize(menu);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.CREATED).send(response);
});
menuRouter.get(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const menu = await menuService.findById(id);
    const data = menuSerializer.serialize(menu);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
menuRouter.put(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const validated = menuValidator.validate(req.body || {}, true);
    const menu = await menuService.update(id, validated);
    const data = menuSerializer.serialize(menu);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.ACCEPTED).send(response);
});
menuRouter.delete(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const menu = await menuService.delete(id);
    const data = menuSerializer.serialize(menu);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.NO_CONTENT).send(response);
});
exports.default = menuRouter;
//# sourceMappingURL=menu.js.map