import { NextFunction, Request, Response } from "express";
declare const errorHandler: (error: Error | unknown, _req: Request, res: Response, _next: NextFunction) => Response<string, any>;
export default errorHandler;
//# sourceMappingURL=error-handler.d.ts.map