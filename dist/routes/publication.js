"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const node_http_exceptions_1 = require("node-http-exceptions");
const config_1 = __importDefault(require("../config"));
const constants_1 = __importDefault(require("../constants"));
const factory_1 = __importDefault(require("../core/publication/factory"));
const serializer_1 = __importDefault(require("../core/publication/serializer"));
const repository_1 = __importDefault(require("../core/publication/repository"));
const validator_1 = __importDefault(require("../core/publication/validator"));
const service_1 = __importDefault(require("../core/publication/service"));
const check_integer_id_1 = __importDefault(require("../middlewares/check-integer-id"));
const ENDPOINT = `${config_1.default.apiPrefix}/publications`;
const publicationRouter = (0, express_1.Router)();
const publicationValidator = new validator_1.default();
const publicationSerializer = new serializer_1.default();
const publicationService = new service_1.default(new repository_1.default(new factory_1.default()));
publicationRouter.get(`${ENDPOINT}`, async (req, res) => {
    const page = Number(req.query['page']) || null;
    const [publications, meta] = (page ?
        await publicationService.getPaginated(page, constants_1.default.MAX_PAGE_SIZE) :
        [await publicationService.getAll(), {}]);
    const data = publicationSerializer.serializeMany(publications);
    const response = {
        data,
        ...meta,
        success: true,
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
publicationRouter.post(`${ENDPOINT}`, async (req, res) => {
    const validated = publicationValidator.validate(req.body || {}, false);
    const publication = await publicationService.save(validated);
    const data = publicationSerializer.serialize(publication);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.CREATED).send(response);
});
publicationRouter.get(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const publication = await publicationService.findById(id);
    const data = publicationSerializer.serialize(publication);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
publicationRouter.put(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const validated = publicationValidator.validate(req.body || {}, true);
    const publication = await publicationService.update(id, validated);
    const data = publicationSerializer.serialize(publication);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.ACCEPTED).send(response);
});
publicationRouter.delete(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const publication = await publicationService.delete(id);
    const data = publicationSerializer.serialize(publication);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.NO_CONTENT).send(response);
});
exports.default = publicationRouter;
//# sourceMappingURL=publication.js.map