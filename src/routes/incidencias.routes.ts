import { Router } from 'express';
import { verificarToken } from '../middlewares/auth.middleware';
import { asyncHandler } from '../middlewares/async-handler';
import * as incidenciasController from '../controllers/incidencias.controller';

export const incidenciasRouter = Router();

incidenciasRouter.use(verificarToken);

incidenciasRouter.get('/', asyncHandler(incidenciasController.obtenerTodas));
incidenciasRouter.post('/', asyncHandler(incidenciasController.crear));
incidenciasRouter.put('/:codigo', asyncHandler(incidenciasController.actualizar));