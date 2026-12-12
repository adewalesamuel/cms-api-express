"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const node_http_exceptions_1 = require("node-http-exceptions");
const config_1 = __importDefault(require("../config"));
const constants_1 = __importDefault(require("../constants"));
const factory_1 = __importDefault(require("../core/blog-categorie/factory"));
const serializer_1 = __importDefault(require("../core/blog-categorie/serializer"));
const repository_1 = __importDefault(require("../core/blog-categorie/repository"));
const validator_1 = __importDefault(require("../core/blog-categorie/validator"));
const service_1 = __importDefault(require("../core/blog-categorie/service"));
const check_integer_id_1 = __importDefault(require("../middlewares/check-integer-id"));
const ENDPOINT = `${config_1.default.apiPrefix}/blog-categories`;
const blogCategorieRouter = (0, express_1.Router)();
const blogCategorieValidator = new validator_1.default();
const blogCategorieSerializer = new serializer_1.default();
const blogCategorieService = new service_1.default(new repository_1.default(new factory_1.default()));
blogCategorieRouter.get(`${ENDPOINT}`, async (req, res) => {
    const page = Number(req.query['page']) || null;
    const [blogCategories, meta] = (page ?
        await blogCategorieService.getPaginated(page, constants_1.default.MAX_PAGE_SIZE) :
        [await blogCategorieService.getAll(), {}]);
    const data = blogCategorieSerializer.serializeMany(blogCategories);
    const response = {
        data,
        ...meta,
        success: true,
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
blogCategorieRouter.post(`${ENDPOINT}`, async (req, res) => {
    const validated = blogCategorieValidator.validate(req.body || {}, false);
    const blogCategorie = await blogCategorieService.save(validated);
    const data = blogCategorieSerializer.serialize(blogCategorie);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.CREATED).send(response);
});
blogCategorieRouter.get(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const blogCategorie = await blogCategorieService.findById(id);
    const data = blogCategorieSerializer.serialize(blogCategorie);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
blogCategorieRouter.put(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const validated = blogCategorieValidator.validate(req.body || {}, true);
    const blogCategorie = await blogCategorieService.update(id, validated);
    const data = blogCategorieSerializer.serialize(blogCategorie);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.ACCEPTED).send(response);
});
blogCategorieRouter.delete(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const blogCategorie = await blogCategorieService.delete(id);
    const data = blogCategorieSerializer.serialize(blogCategorie);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.NO_CONTENT).send(response);
});
exports.default = blogCategorieRouter;
//# sourceMappingURL=blog-categorie.js.map