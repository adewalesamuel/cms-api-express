"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const node_http_exceptions_1 = require("node-http-exceptions");
const config_1 = __importDefault(require("../config"));
const constants_1 = __importDefault(require("../constants"));
const factory_1 = __importDefault(require("../core/comments/factory"));
const serializer_1 = __importDefault(require("../core/comments/serializer"));
const repository_1 = __importDefault(require("../core/comments/repository"));
const validator_1 = __importDefault(require("../core/comments/validator"));
const service_1 = __importDefault(require("../core/comments/service"));
const check_integer_id_1 = __importDefault(require("../middlewares/check-integer-id"));
const ENDPOINT = `${config_1.default.apiPrefix}/commentss`;
const commentsRouter = (0, express_1.Router)();
const commentsValidator = new validator_1.default();
const commentsSerializer = new serializer_1.default();
const commentsService = new service_1.default(new repository_1.default(new factory_1.default()));
commentsRouter.get(`${ENDPOINT}`, async (req, res) => {
    const page = Number(req.query['page']) || null;
    const [commentss, meta] = (page ?
        await commentsService.getPaginated(page, constants_1.default.MAX_PAGE_SIZE) :
        [await commentsService.getAll(), {}]);
    const data = commentsSerializer.serializeMany(commentss);
    const response = {
        data,
        ...meta,
        success: true,
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
commentsRouter.post(`${ENDPOINT}`, async (req, res) => {
    const validated = commentsValidator.validate(req.body || {}, false);
    const comments = await commentsService.save(validated);
    const data = commentsSerializer.serialize(comments);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.CREATED).send(response);
});
commentsRouter.get(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const comments = await commentsService.findById(id);
    const data = commentsSerializer.serialize(comments);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
commentsRouter.put(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const validated = commentsValidator.validate(req.body || {}, true);
    const comments = await commentsService.update(id, validated);
    const data = commentsSerializer.serialize(comments);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.ACCEPTED).send(response);
});
commentsRouter.delete(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const comments = await commentsService.delete(id);
    const data = commentsSerializer.serialize(comments);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.NO_CONTENT).send(response);
});
exports.default = commentsRouter;
//# sourceMappingURL=comments.js.map