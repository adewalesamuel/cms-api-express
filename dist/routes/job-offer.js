"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const node_http_exceptions_1 = require("node-http-exceptions");
const config_1 = __importDefault(require("../config"));
const constants_1 = __importDefault(require("../constants"));
const factory_1 = __importDefault(require("../core/job-offer/factory"));
const serializer_1 = __importDefault(require("../core/job-offer/serializer"));
const repository_1 = __importDefault(require("../core/job-offer/repository"));
const validator_1 = __importDefault(require("../core/job-offer/validator"));
const service_1 = __importDefault(require("../core/job-offer/service"));
const check_integer_id_1 = __importDefault(require("../middlewares/check-integer-id"));
const ENDPOINT = `${config_1.default.apiPrefix}/job-offers`;
const jobOfferRouter = (0, express_1.Router)();
const jobOfferValidator = new validator_1.default();
const jobOfferSerializer = new serializer_1.default();
const jobOfferService = new service_1.default(new repository_1.default(new factory_1.default()));
jobOfferRouter.get(`${ENDPOINT}`, async (req, res) => {
    const page = Number(req.query['page']) || null;
    const [jobOffers, meta] = (page ?
        await jobOfferService.getPaginated(page, constants_1.default.MAX_PAGE_SIZE) :
        [await jobOfferService.getAll(), {}]);
    const data = jobOfferSerializer.serializeMany(jobOffers);
    const response = {
        data,
        ...meta,
        success: true,
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
jobOfferRouter.post(`${ENDPOINT}`, async (req, res) => {
    const validated = jobOfferValidator.validate(req.body || {}, false);
    const jobOffer = await jobOfferService.save(validated);
    const data = jobOfferSerializer.serialize(jobOffer);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.CREATED).send(response);
});
jobOfferRouter.get(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const jobOffer = await jobOfferService.findById(id);
    const data = jobOfferSerializer.serialize(jobOffer);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
jobOfferRouter.put(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const validated = jobOfferValidator.validate(req.body || {}, true);
    const jobOffer = await jobOfferService.update(id, validated);
    const data = jobOfferSerializer.serialize(jobOffer);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.ACCEPTED).send(response);
});
jobOfferRouter.delete(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const jobOffer = await jobOfferService.delete(id);
    const data = jobOfferSerializer.serialize(jobOffer);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.NO_CONTENT).send(response);
});
exports.default = jobOfferRouter;
//# sourceMappingURL=job-offer.js.map