"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const node_http_exceptions_1 = require("node-http-exceptions");
const config_1 = __importDefault(require("../config"));
const constants_1 = __importDefault(require("../constants"));
const factory_1 = __importDefault(require("../core/blog-post-image/factory"));
const serializer_1 = __importDefault(require("../core/blog-post-image/serializer"));
const repository_1 = __importDefault(require("../core/blog-post-image/repository"));
const validator_1 = __importDefault(require("../core/blog-post-image/validator"));
const service_1 = __importDefault(require("../core/blog-post-image/service"));
const check_integer_id_1 = __importDefault(require("../middlewares/check-integer-id"));
const ENDPOINT = `${config_1.default.apiPrefix}/blog-post-images`;
const blogPostImageRouter = (0, express_1.Router)();
const blogPostImageValidator = new validator_1.default();
const blogPostImageSerializer = new serializer_1.default();
const blogPostImageService = new service_1.default(new repository_1.default(new factory_1.default()));
blogPostImageRouter.get(`${ENDPOINT}`, async (req, res) => {
    const page = Number(req.query['page']) || null;
    const [blogPostImages, meta] = (page ?
        await blogPostImageService.getPaginated(page, constants_1.default.MAX_PAGE_SIZE) :
        [await blogPostImageService.getAll(), {}]);
    const data = blogPostImageSerializer.serializeMany(blogPostImages);
    const response = {
        data,
        ...meta,
        success: true,
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
blogPostImageRouter.post(`${ENDPOINT}`, async (req, res) => {
    const validated = blogPostImageValidator.validate(req.body || {}, false);
    const blogPostImage = await blogPostImageService.save(validated);
    const data = blogPostImageSerializer.serialize(blogPostImage);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.CREATED).send(response);
});
blogPostImageRouter.get(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const blogPostImage = await blogPostImageService.findById(id);
    const data = blogPostImageSerializer.serialize(blogPostImage);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
blogPostImageRouter.put(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const validated = blogPostImageValidator.validate(req.body || {}, true);
    const blogPostImage = await blogPostImageService.update(id, validated);
    const data = blogPostImageSerializer.serialize(blogPostImage);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.ACCEPTED).send(response);
});
blogPostImageRouter.delete(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const blogPostImage = await blogPostImageService.delete(id);
    const data = blogPostImageSerializer.serialize(blogPostImage);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.NO_CONTENT).send(response);
});
exports.default = blogPostImageRouter;
//# sourceMappingURL=blog-post-image.js.map