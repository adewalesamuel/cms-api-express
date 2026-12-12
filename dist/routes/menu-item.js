"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const node_http_exceptions_1 = require("node-http-exceptions");
const config_1 = __importDefault(require("../config"));
const constants_1 = __importDefault(require("../constants"));
const factory_1 = __importDefault(require("../core/menu-item/factory"));
const serializer_1 = __importDefault(require("../core/menu-item/serializer"));
const repository_1 = __importDefault(require("../core/menu-item/repository"));
const validator_1 = __importDefault(require("../core/menu-item/validator"));
const service_1 = __importDefault(require("../core/menu-item/service"));
const check_integer_id_1 = __importDefault(require("../middlewares/check-integer-id"));
const ENDPOINT = `${config_1.default.apiPrefix}/menu-items`;
const menuItemRouter = (0, express_1.Router)();
const menuItemValidator = new validator_1.default();
const menuItemSerializer = new serializer_1.default();
const menuItemService = new service_1.default(new repository_1.default(new factory_1.default()));
menuItemRouter.get(`${ENDPOINT}`, async (req, res) => {
    const page = Number(req.query['page']) || null;
    const [menuItems, meta] = (page ?
        await menuItemService.getPaginated(page, constants_1.default.MAX_PAGE_SIZE) :
        [await menuItemService.getAll(), {}]);
    const data = menuItemSerializer.serializeMany(menuItems);
    const response = {
        data,
        ...meta,
        success: true,
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
menuItemRouter.post(`${ENDPOINT}`, async (req, res) => {
    const validated = menuItemValidator.validate(req.body || {}, false);
    const menuItem = await menuItemService.save(validated);
    const data = menuItemSerializer.serialize(menuItem);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.CREATED).send(response);
});
menuItemRouter.get(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const menuItem = await menuItemService.findById(id);
    const data = menuItemSerializer.serialize(menuItem);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
menuItemRouter.put(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const validated = menuItemValidator.validate(req.body || {}, true);
    const menuItem = await menuItemService.update(id, validated);
    const data = menuItemSerializer.serialize(menuItem);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.ACCEPTED).send(response);
});
menuItemRouter.delete(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const menuItem = await menuItemService.delete(id);
    const data = menuItemSerializer.serialize(menuItem);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.NO_CONTENT).send(response);
});
exports.default = menuItemRouter;
//# sourceMappingURL=menu-item.js.map