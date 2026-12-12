"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const node_http_exceptions_1 = require("node-http-exceptions");
const config_1 = __importDefault(require("../config"));
const constants_1 = __importDefault(require("../constants"));
const factory_1 = __importDefault(require("../core/job-application/factory"));
const serializer_1 = __importDefault(require("../core/job-application/serializer"));
const repository_1 = __importDefault(require("../core/job-application/repository"));
const validator_1 = __importDefault(require("../core/job-application/validator"));
const service_1 = __importDefault(require("../core/job-application/service"));
const check_integer_id_1 = __importDefault(require("../middlewares/check-integer-id"));
const ENDPOINT = `${config_1.default.apiPrefix}/job-applications`;
const jobApplicationRouter = (0, express_1.Router)();
const jobApplicationValidator = new validator_1.default();
const jobApplicationSerializer = new serializer_1.default();
const jobApplicationService = new service_1.default(new repository_1.default(new factory_1.default()));
jobApplicationRouter.get(`${ENDPOINT}`, async (req, res) => {
    const page = Number(req.query['page']) || null;
    const [jobApplications, meta] = (page ?
        await jobApplicationService.getPaginated(page, constants_1.default.MAX_PAGE_SIZE) :
        [await jobApplicationService.getAll(), {}]);
    const data = jobApplicationSerializer.serializeMany(jobApplications);
    const response = {
        data,
        ...meta,
        success: true,
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
jobApplicationRouter.post(`${ENDPOINT}`, async (req, res) => {
    const validated = jobApplicationValidator.validate(req.body || {}, false);
    const jobApplication = await jobApplicationService.save(validated);
    const data = jobApplicationSerializer.serialize(jobApplication);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.CREATED).send(response);
});
jobApplicationRouter.get(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const jobApplication = await jobApplicationService.findById(id);
    const data = jobApplicationSerializer.serialize(jobApplication);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
jobApplicationRouter.put(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const validated = jobApplicationValidator.validate(req.body || {}, true);
    const jobApplication = await jobApplicationService.update(id, validated);
    const data = jobApplicationSerializer.serialize(jobApplication);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.ACCEPTED).send(response);
});
jobApplicationRouter.delete(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const jobApplication = await jobApplicationService.delete(id);
    const data = jobApplicationSerializer.serialize(jobApplication);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.NO_CONTENT).send(response);
});
exports.default = jobApplicationRouter;
//# sourceMappingURL=job-application.js.map