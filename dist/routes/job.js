"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const node_http_exceptions_1 = require("node-http-exceptions");
const config_1 = __importDefault(require("../config"));
const constants_1 = __importDefault(require("../constants"));
const factory_1 = __importDefault(require("../core/job/factory"));
const serializer_1 = __importDefault(require("../core/job/serializer"));
const repository_1 = __importDefault(require("../core/job/repository"));
const validator_1 = __importDefault(require("../core/job/validator"));
const service_1 = __importDefault(require("../core/job/service"));
const check_integer_id_1 = __importDefault(require("../middlewares/check-integer-id"));
const ENDPOINT = `${config_1.default.apiPrefix}/jobs`;
const jobRouter = (0, express_1.Router)();
const jobValidator = new validator_1.default();
const jobSerializer = new serializer_1.default();
const jobService = new service_1.default(new repository_1.default(new factory_1.default()));
jobRouter.get(`${ENDPOINT}`, async (req, res) => {
    const page = Number(req.query['page']) || null;
    const [jobs, meta] = (page ?
        await jobService.getPaginated(page, constants_1.default.MAX_PAGE_SIZE) :
        [await jobService.getAll(), {}]);
    const data = jobSerializer.serializeMany(jobs);
    const response = {
        data,
        ...meta,
        success: true,
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
jobRouter.post(`${ENDPOINT}`, async (req, res) => {
    const validated = jobValidator.validate(req.body || {}, false);
    const job = await jobService.save(validated);
    const data = jobSerializer.serialize(job);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.CREATED).send(response);
});
jobRouter.get(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const job = await jobService.findById(id);
    const data = jobSerializer.serialize(job);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
jobRouter.put(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const validated = jobValidator.validate(req.body || {}, true);
    const job = await jobService.update(id, validated);
    const data = jobSerializer.serialize(job);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.ACCEPTED).send(response);
});
jobRouter.delete(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const job = await jobService.delete(id);
    const data = jobSerializer.serialize(job);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.NO_CONTENT).send(response);
});
exports.default = jobRouter;
//# sourceMappingURL=job.js.map