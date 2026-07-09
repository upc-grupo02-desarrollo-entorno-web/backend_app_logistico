// backend/src/middlewares/async-handler.ts
import { Request, Response, NextFunction, RequestHandler } from 'express';

type ManejadorAsincrono = (req: Request, res: Response, next: NextFunction) => Promise<void>;

// Express 4 no captura los errores de una Promise rechazada dentro de un handler async:
// sin este wrapper, un fallo de MySQL dejaría la petición colgada para siempre en el navegador.
// asyncHandler atrapa ese rechazo y lo reenvía a next(), que dispara el middleware de errores de app.ts.
export function asyncHandler(fn: ManejadorAsincrono): RequestHandler {
  return (req, res, next) => {
    fn(req, res, next).catch(next);
  };
}