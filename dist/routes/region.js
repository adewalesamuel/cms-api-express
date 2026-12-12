"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const node_http_exceptions_1 = require("node-http-exceptions");
const config_1 = __importDefault(require("../config"));
const constants_1 = __importDefault(require("../constants"));
const factory_1 = __importDefault(require("../core/region/factory"));
const serializer_1 = __importDefault(require("../core/region/serializer"));
const repository_1 = __importDefault(require("../core/region/repository"));
const validator_1 = __importDefault(require("../core/region/validator"));
const service_1 = __importDefault(require("../core/region/service"));
const check_integer_id_1 = __importDefault(require("../middlewares/check-integer-id"));
const ENDPOINT = `${config_1.default.apiPrefix}/regions`;
const regionRouter = (0, express_1.Router)();
const regionValidator = new validator_1.default();
const regionSerializer = new serializer_1.default();
const regionService = new service_1.default(new repository_1.default(new factory_1.default()));
regionRouter.get(`${ENDPOINT}`, async (req, res) => {
    const page = Number(req.query['page']) || null;
    const [regions, meta] = (page ?
        await regionService.getPaginated(page, constants_1.default.MAX_PAGE_SIZE) :
        [await regionService.getAll(), {}]);
    const data = regionSerializer.serializeMany(regions);
    const response = {
        data,
        ...meta,
        success: true,
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
regionRouter.post(`${ENDPOINT}`, async (req, res) => {
    const validated = regionValidator.validate(req.body || {}, false);
    const region = await regionService.save(validated);
    const data = regionSerializer.serialize(region);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.CREATED).send(response);
});
regionRouter.get(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const region = await regionService.findById(id);
    const data = regionSerializer.serialize(region);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
regionRouter.put(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const validated = regionValidator.validate(req.body || {}, true);
    const region = await regionService.update(id, validated);
    const data = regionSerializer.serialize(region);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.ACCEPTED).send(response);
});
regionRouter.delete(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const region = await regionService.delete(id);
    const data = regionSerializer.serialize(region);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.NO_CONTENT).send(response);
});
exports.default = regionRouter;
//# sourceMappingURL=region.js.map