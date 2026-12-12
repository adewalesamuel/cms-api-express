"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const node_http_exceptions_1 = require("node-http-exceptions");
const checkIntegerId = (req, _res, next) => {
    const id = Number(req.params['id']);
    if (!Number.isInteger(id) ||
        id <= 0 ||
        id >= Number.MAX_SAFE_INTEGER) {
        throw new node_http_exceptions_1.BadRequestException('id must be valid integer');
    }
    next();
};
exports.default = checkIntegerId;
//# sourceMappingURL=check-integer-id.js.map