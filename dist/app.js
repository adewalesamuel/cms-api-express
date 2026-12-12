"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const morgan_1 = __importDefault(require("morgan"));
const express_rate_limit_1 = require("express-rate-limit");
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const compression_1 = __importDefault(require("compression"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const constants_1 = __importDefault(require("./constants"));
require("./model-registry");
const error_handler_1 = __importDefault(require("./middlewares/error-handler"));
const not_found_handler_1 = __importDefault(require("./middlewares/not-found-handler"));
const user_1 = __importDefault(require("./routes/user"));
const agencie_1 = __importDefault(require("./routes/agencie"));
const blog_categorie_1 = __importDefault(require("./routes/blog-categorie"));
const blog_post_1 = __importDefault(require("./routes/blog-post"));
const blog_post_image_1 = __importDefault(require("./routes/blog-post-image"));
const comments_1 = __importDefault(require("./routes/comments"));
const contact_request_1 = __importDefault(require("./routes/contact-request"));
const faq_1 = __importDefault(require("./routes/faq"));
const job_1 = __importDefault(require("./routes/job"));
const job_application_1 = __importDefault(require("./routes/job-application"));
const job_offer_1 = __importDefault(require("./routes/job-offer"));
const layout_binding_1 = __importDefault(require("./routes/layout-binding"));
const media_1 = __importDefault(require("./routes/media"));
const menu_1 = __importDefault(require("./routes/menu"));
const menu_item_1 = __importDefault(require("./routes/menu-item"));
const page_1 = __importDefault(require("./routes/page"));
const permission_1 = __importDefault(require("./routes/permission"));
const popup_1 = __importDefault(require("./routes/popup"));
const product_1 = __importDefault(require("./routes/product"));
const publication_1 = __importDefault(require("./routes/publication"));
const region_1 = __importDefault(require("./routes/region"));
const request_audit_log_1 = __importDefault(require("./routes/request-audit-log"));
const role_1 = __importDefault(require("./routes/role"));
const section_1 = __importDefault(require("./routes/section"));
const section_type_1 = __importDefault(require("./routes/section-type"));
const service_1 = __importDefault(require("./routes/service"));
const user_token_1 = __importDefault(require("./routes/user-token"));
const app = (0, express_1.default)();
app.use((0, morgan_1.default)('combined'));
app.use((0, express_rate_limit_1.rateLimit)({
    windowMs: constants_1.default.RATE_LIMIT_WONDOW_IN_MUNUTES * 60 * 1000,
    limit: constants_1.default.RATE_LIMIT,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    ipv6Subnet: 56,
}));
app.use((0, cors_1.default)({
    origin: '*',
    allowedHeaders: '*',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
}));
app.use((0, helmet_1.default)());
app.use((0, compression_1.default)());
;
app.use((0, cookie_parser_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.urlencoded());
app.disable('x-powered-by');
app.use(user_1.default);
app.use(agencie_1.default);
app.use(blog_categorie_1.default);
app.use(blog_post_1.default);
app.use(blog_post_image_1.default);
app.use(comments_1.default);
app.use(contact_request_1.default);
app.use(faq_1.default);
app.use(job_1.default);
app.use(job_application_1.default);
app.use(job_offer_1.default);
app.use(layout_binding_1.default);
app.use(media_1.default);
app.use(menu_1.default);
app.use(menu_item_1.default);
app.use(page_1.default);
app.use(permission_1.default);
app.use(popup_1.default);
app.use(product_1.default);
app.use(publication_1.default);
app.use(region_1.default);
app.use(request_audit_log_1.default);
app.use(role_1.default);
app.use(section_1.default);
app.use(section_type_1.default);
app.use(service_1.default);
app.use(user_token_1.default);
app.use(not_found_handler_1.default);
app.use(error_handler_1.default);
exports.default = app;
//# sourceMappingURL=app.js.map