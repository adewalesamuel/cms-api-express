"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const node_http_exceptions_1 = require("node-http-exceptions");
const config_1 = __importDefault(require("../config"));
const constants_1 = __importDefault(require("../constants"));
const factory_1 = __importDefault(require("../core/product/factory"));
const serializer_1 = __importDefault(require("../core/product/serializer"));
const repository_1 = __importDefault(require("../core/product/repository"));
const validator_1 = __importDefault(require("../core/product/validator"));
const service_1 = __importDefault(require("../core/product/service"));
const check_integer_id_1 = __importDefault(require("../middlewares/check-integer-id"));
const ENDPOINT = `${config_1.default.apiPrefix}/products`;
const productRouter = (0, express_1.Router)();
const productValidator = new validator_1.default();
const productSerializer = new serializer_1.default();
const productService = new service_1.default(new repository_1.default(new factory_1.default()));
productRouter.get(`${ENDPOINT}`, async (req, res) => {
    const page = Number(req.query['page']) || null;
    const [products, meta] = (page ?
        await productService.getPaginated(page, constants_1.default.MAX_PAGE_SIZE) :
        [await productService.getAll(), {}]);
    const data = productSerializer.serializeMany(products);
    const response = {
        data,
        ...meta,
        success: true,
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
productRouter.post(`${ENDPOINT}`, async (req, res) => {
    const validated = productValidator.validate(req.body || {}, false);
    const product = await productService.save(validated);
    const data = productSerializer.serialize(product);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.CREATED).send(response);
});
productRouter.get(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const product = await productService.findById(id);
    const data = productSerializer.serialize(product);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
productRouter.put(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const validated = productValidator.validate(req.body || {}, true);
    const product = await productService.update(id, validated);
    const data = productSerializer.serialize(product);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.ACCEPTED).send(response);
});
productRouter.delete(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const product = await productService.delete(id);
    const data = productSerializer.serialize(product);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.NO_CONTENT).send(response);
});
exports.default = productRouter;
//# sourceMappingURL=product.js.map