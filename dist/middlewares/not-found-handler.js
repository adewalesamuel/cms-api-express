"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const node_http_exceptions_1 = require("node-http-exceptions");
const notFoundHandler = (req, _res) => {
    throw new node_http_exceptions_1.BadRequestException(`path ${req.path} not found`);
};
exports.default = notFoundHandler;
//# sourceMappingURL=not-found-handler.js.map