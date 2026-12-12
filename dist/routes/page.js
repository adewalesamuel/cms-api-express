"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const node_http_exceptions_1 = require("node-http-exceptions");
const config_1 = __importDefault(require("../config"));
const constants_1 = __importDefault(require("../constants"));
const factory_1 = __importDefault(require("../core/page/factory"));
const serializer_1 = __importDefault(require("../core/page/serializer"));
const repository_1 = __importDefault(require("../core/page/repository"));
const validator_1 = __importDefault(require("../core/page/validator"));
const service_1 = __importDefault(require("../core/page/service"));
const check_integer_id_1 = __importDefault(require("../middlewares/check-integer-id"));
const ENDPOINT = `${config_1.default.apiPrefix}/pages`;
const pageRouter = (0, express_1.Router)();
const pageValidator = new validator_1.default();
const pageSerializer = new serializer_1.default();
const pageService = new service_1.default(new repository_1.default(new factory_1.default()));
pageRouter.get(`${ENDPOINT}`, async (req, res) => {
    const page = Number(req.query['page']) || null;
    const [pages, meta] = (page ?
        await pageService.getPaginated(page, constants_1.default.MAX_PAGE_SIZE) :
        [await pageService.getAll(), {}]);
    const data = pageSerializer.serializeMany(pages);
    const response = {
        data,
        ...meta,
        success: true,
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
pageRouter.post(`${ENDPOINT}`, async (req, res) => {
    const validated = pageValidator.validate(req.body || {}, false);
    const page = await pageService.save(validated);
    const data = pageSerializer.serialize(page);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.CREATED).send(response);
});
pageRouter.get(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const page = await pageService.findById(id);
    const data = pageSerializer.serialize(page);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
pageRouter.put(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const validated = pageValidator.validate(req.body || {}, true);
    const page = await pageService.update(id, validated);
    const data = pageSerializer.serialize(page);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.ACCEPTED).send(response);
});
pageRouter.delete(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const page = await pageService.delete(id);
    const data = pageSerializer.serialize(page);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.NO_CONTENT).send(response);
});
exports.default = pageRouter;
//# sourceMappingURL=page.js.map