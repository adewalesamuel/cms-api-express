"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const node_http_exceptions_1 = require("node-http-exceptions");
const config_1 = __importDefault(require("../config"));
const constants_1 = __importDefault(require("../constants"));
const factory_1 = __importDefault(require("../core/section-type/factory"));
const serializer_1 = __importDefault(require("../core/section-type/serializer"));
const repository_1 = __importDefault(require("../core/section-type/repository"));
const validator_1 = __importDefault(require("../core/section-type/validator"));
const service_1 = __importDefault(require("../core/section-type/service"));
const check_integer_id_1 = __importDefault(require("../middlewares/check-integer-id"));
const ENDPOINT = `${config_1.default.apiPrefix}/section-types`;
const sectionTypeRouter = (0, express_1.Router)();
const sectionTypeValidator = new validator_1.default();
const sectionTypeSerializer = new serializer_1.default();
const sectionTypeService = new service_1.default(new repository_1.default(new factory_1.default()));
sectionTypeRouter.get(`${ENDPOINT}`, async (req, res) => {
    const page = Number(req.query['page']) || null;
    const [sectionTypes, meta] = (page ?
        await sectionTypeService.getPaginated(page, constants_1.default.MAX_PAGE_SIZE) :
        [await sectionTypeService.getAll(), {}]);
    const data = sectionTypeSerializer.serializeMany(sectionTypes);
    const response = {
        data,
        ...meta,
        success: true,
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
sectionTypeRouter.post(`${ENDPOINT}`, async (req, res) => {
    const validated = sectionTypeValidator.validate(req.body || {}, false);
    const sectionType = await sectionTypeService.save(validated);
    const data = sectionTypeSerializer.serialize(sectionType);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.CREATED).send(response);
});
sectionTypeRouter.get(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const sectionType = await sectionTypeService.findById(id);
    const data = sectionTypeSerializer.serialize(sectionType);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
sectionTypeRouter.put(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const validated = sectionTypeValidator.validate(req.body || {}, true);
    const sectionType = await sectionTypeService.update(id, validated);
    const data = sectionTypeSerializer.serialize(sectionType);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.ACCEPTED).send(response);
});
sectionTypeRouter.delete(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const sectionType = await sectionTypeService.delete(id);
    const data = sectionTypeSerializer.serialize(sectionType);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.NO_CONTENT).send(response);
});
exports.default = sectionTypeRouter;
//# sourceMappingURL=section-type.js.map