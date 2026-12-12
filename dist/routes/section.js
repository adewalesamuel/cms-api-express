"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const node_http_exceptions_1 = require("node-http-exceptions");
const config_1 = __importDefault(require("../config"));
const constants_1 = __importDefault(require("../constants"));
const factory_1 = __importDefault(require("../core/section/factory"));
const serializer_1 = __importDefault(require("../core/section/serializer"));
const repository_1 = __importDefault(require("../core/section/repository"));
const validator_1 = __importDefault(require("../core/section/validator"));
const service_1 = __importDefault(require("../core/section/service"));
const check_integer_id_1 = __importDefault(require("../middlewares/check-integer-id"));
const ENDPOINT = `${config_1.default.apiPrefix}/sections`;
const sectionRouter = (0, express_1.Router)();
const sectionValidator = new validator_1.default();
const sectionSerializer = new serializer_1.default();
const sectionService = new service_1.default(new repository_1.default(new factory_1.default()));
sectionRouter.get(`${ENDPOINT}`, async (req, res) => {
    const page = Number(req.query['page']) || null;
    const [sections, meta] = (page ?
        await sectionService.getPaginated(page, constants_1.default.MAX_PAGE_SIZE) :
        [await sectionService.getAll(), {}]);
    const data = sectionSerializer.serializeMany(sections);
    const response = {
        data,
        ...meta,
        success: true,
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
sectionRouter.post(`${ENDPOINT}`, async (req, res) => {
    const validated = sectionValidator.validate(req.body || {}, false);
    const section = await sectionService.save(validated);
    const data = sectionSerializer.serialize(section);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.CREATED).send(response);
});
sectionRouter.get(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const section = await sectionService.findById(id);
    const data = sectionSerializer.serialize(section);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
sectionRouter.put(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const validated = sectionValidator.validate(req.body || {}, true);
    const section = await sectionService.update(id, validated);
    const data = sectionSerializer.serialize(section);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.ACCEPTED).send(response);
});
sectionRouter.delete(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const section = await sectionService.delete(id);
    const data = sectionSerializer.serialize(section);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.NO_CONTENT).send(response);
});
exports.default = sectionRouter;
//# sourceMappingURL=section.js.map