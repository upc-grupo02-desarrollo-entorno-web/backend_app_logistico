import { Router } from 'express';
import { asyncHandler } from '../middlewares/async-handler';
import { login } from '../controllers/auth.controller';

export const authRouter = Router();

authRouter.post('/login', asyncHandler(login));
