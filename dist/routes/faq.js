"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const node_http_exceptions_1 = require("node-http-exceptions");
const config_1 = __importDefault(require("../config"));
const constants_1 = __importDefault(require("../constants"));
const factory_1 = __importDefault(require("../core/faq/factory"));
const serializer_1 = __importDefault(require("../core/faq/serializer"));
const repository_1 = __importDefault(require("../core/faq/repository"));
const validator_1 = __importDefault(require("../core/faq/validator"));
const service_1 = __importDefault(require("../core/faq/service"));
const check_integer_id_1 = __importDefault(require("../middlewares/check-integer-id"));
const ENDPOINT = `${config_1.default.apiPrefix}/faqs`;
const faqRouter = (0, express_1.Router)();
const faqValidator = new validator_1.default();
const faqSerializer = new serializer_1.default();
const faqService = new service_1.default(new repository_1.default(new factory_1.default()));
faqRouter.get(`${ENDPOINT}`, async (req, res) => {
    const page = Number(req.query['page']) || null;
    const [faqs, meta] = (page ?
        await faqService.getPaginated(page, constants_1.default.MAX_PAGE_SIZE) :
        [await faqService.getAll(), {}]);
    const data = faqSerializer.serializeMany(faqs);
    const response = {
        data,
        ...meta,
        success: true,
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
faqRouter.post(`${ENDPOINT}`, async (req, res) => {
    const validated = faqValidator.validate(req.body || {}, false);
    const faq = await faqService.save(validated);
    const data = faqSerializer.serialize(faq);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.CREATED).send(response);
});
faqRouter.get(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const faq = await faqService.findById(id);
    const data = faqSerializer.serialize(faq);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
faqRouter.put(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const validated = faqValidator.validate(req.body || {}, true);
    const faq = await faqService.update(id, validated);
    const data = faqSerializer.serialize(faq);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.ACCEPTED).send(response);
});
faqRouter.delete(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const faq = await faqService.delete(id);
    const data = faqSerializer.serialize(faq);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.NO_CONTENT).send(response);
});
exports.default = faqRouter;
//# sourceMappingURL=faq.js.map