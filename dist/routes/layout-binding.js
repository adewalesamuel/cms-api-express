"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const node_http_exceptions_1 = require("node-http-exceptions");
const config_1 = __importDefault(require("../config"));
const constants_1 = __importDefault(require("../constants"));
const factory_1 = __importDefault(require("../core/layout-binding/factory"));
const serializer_1 = __importDefault(require("../core/layout-binding/serializer"));
const repository_1 = __importDefault(require("../core/layout-binding/repository"));
const validator_1 = __importDefault(require("../core/layout-binding/validator"));
const service_1 = __importDefault(require("../core/layout-binding/service"));
const check_integer_id_1 = __importDefault(require("../middlewares/check-integer-id"));
const ENDPOINT = `${config_1.default.apiPrefix}/layout-bindings`;
const layoutBindingRouter = (0, express_1.Router)();
const layoutBindingValidator = new validator_1.default();
const layoutBindingSerializer = new serializer_1.default();
const layoutBindingService = new service_1.default(new repository_1.default(new factory_1.default()));
layoutBindingRouter.get(`${ENDPOINT}`, async (req, res) => {
    const page = Number(req.query['page']) || null;
    const [layoutBindings, meta] = (page ?
        await layoutBindingService.getPaginated(page, constants_1.default.MAX_PAGE_SIZE) :
        [await layoutBindingService.getAll(), {}]);
    const data = layoutBindingSerializer.serializeMany(layoutBindings);
    const response = {
        data,
        ...meta,
        success: true,
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
layoutBindingRouter.post(`${ENDPOINT}`, async (req, res) => {
    const validated = layoutBindingValidator.validate(req.body || {}, false);
    const layoutBinding = await layoutBindingService.save(validated);
    const data = layoutBindingSerializer.serialize(layoutBinding);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.CREATED).send(response);
});
layoutBindingRouter.get(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const layoutBinding = await layoutBindingService.findById(id);
    const data = layoutBindingSerializer.serialize(layoutBinding);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
layoutBindingRouter.put(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const validated = layoutBindingValidator.validate(req.body || {}, true);
    const layoutBinding = await layoutBindingService.update(id, validated);
    const data = layoutBindingSerializer.serialize(layoutBinding);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.ACCEPTED).send(response);
});
layoutBindingRouter.delete(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const layoutBinding = await layoutBindingService.delete(id);
    const data = layoutBindingSerializer.serialize(layoutBinding);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.NO_CONTENT).send(response);
});
exports.default = layoutBindingRouter;
//# sourceMappingURL=layout-binding.js.map