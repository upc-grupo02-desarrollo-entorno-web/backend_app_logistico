import { Router } from 'express';
import { verificarToken } from '../middlewares/auth.middleware';
import { asyncHandler } from '../middlewares/async-handler';
import * as despachosController from '../controllers/despachos.controller';

export const despachosRouter = Router();

despachosRouter.use(verificarToken);

despachosRouter.get('/', asyncHandler(despachosController.obtenerTodos));
despachosRouter.get('/activos', asyncHandler(despachosController.obtenerActivos));
despachosRouter.post('/', asyncHandler(despachosController.crear));
despachosRouter.put('/:codigo', asyncHandler(despachosController.actualizar));
despachosRouter.delete('/:codigo', asyncHandler(despachosController.eliminar));