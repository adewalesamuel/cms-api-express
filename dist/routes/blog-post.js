"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const node_http_exceptions_1 = require("node-http-exceptions");
const config_1 = __importDefault(require("../config"));
const constants_1 = __importDefault(require("../constants"));
const factory_1 = __importDefault(require("../core/blog-post/factory"));
const serializer_1 = __importDefault(require("../core/blog-post/serializer"));
const repository_1 = __importDefault(require("../core/blog-post/repository"));
const validator_1 = __importDefault(require("../core/blog-post/validator"));
const service_1 = __importDefault(require("../core/blog-post/service"));
const check_integer_id_1 = __importDefault(require("../middlewares/check-integer-id"));
const ENDPOINT = `${config_1.default.apiPrefix}/blog-posts`;
const blogPostRouter = (0, express_1.Router)();
const blogPostValidator = new validator_1.default();
const blogPostSerializer = new serializer_1.default();
const blogPostService = new service_1.default(new repository_1.default(new factory_1.default()));
blogPostRouter.get(`${ENDPOINT}`, async (req, res) => {
    const page = Number(req.query['page']) || null;
    const [blogPosts, meta] = (page ?
        await blogPostService.getPaginated(page, constants_1.default.MAX_PAGE_SIZE) :
        [await blogPostService.getAll(), {}]);
    const data = blogPostSerializer.serializeMany(blogPosts);
    const response = {
        data,
        ...meta,
        success: true,
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
blogPostRouter.post(`${ENDPOINT}`, async (req, res) => {
    const validated = blogPostValidator.validate(req.body || {}, false);
    const blogPost = await blogPostService.save(validated);
    const data = blogPostSerializer.serialize(blogPost);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.CREATED).send(response);
});
blogPostRouter.get(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const blogPost = await blogPostService.findById(id);
    const data = blogPostSerializer.serialize(blogPost);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
blogPostRouter.put(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const validated = blogPostValidator.validate(req.body || {}, true);
    const blogPost = await blogPostService.update(id, validated);
    const data = blogPostSerializer.serialize(blogPost);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.ACCEPTED).send(response);
});
blogPostRouter.delete(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const blogPost = await blogPostService.delete(id);
    const data = blogPostSerializer.serialize(blogPost);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.NO_CONTENT).send(response);
});
exports.default = blogPostRouter;
//# sourceMappingURL=blog-post.js.map