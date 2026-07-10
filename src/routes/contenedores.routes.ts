import { Router } from 'express';
import { verificarToken } from '../middlewares/auth.middleware';
import { asyncHandler } from '../middlewares/async-handler';
import * as contenedoresController from '../controllers/contenedores.controller';

export const contenedoresRouter = Router();

contenedoresRouter.use(verificarToken);

contenedoresRouter.get('/', asyncHandler(contenedoresController.obtenerTodos));
contenedoresRouter.post('/', asyncHandler(contenedoresController.crear));
contenedoresRouter.put('/:codigo', asyncHandler(contenedoresController.actualizar));
contenedoresRouter.delete('/:codigo', asyncHandler(contenedoresController.eliminar));