// backend/src/middlewares/auth.middleware.ts
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export interface PayloadUsuario {
  usuario: string;
  rol: 'cliente' | 'admin';
}

// Angular envía el token en cada request gracias al interceptor (Parte 9).
// Aquí lo validamos antes de dejar pasar la petición al controlador.
export function verificarToken(req: Request, res: Response, next: NextFunction): void {
  const encabezado = req.headers.authorization;

  if (!encabezado || !encabezado.startsWith('Bearer ')) {
    res.status(401).json({ mensaje: 'No se envió un token de autenticación.' });
    return;
  }

  const token = encabezado.substring('Bearer '.length);

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET as string) as PayloadUsuario;
    (req as Request & { usuario: PayloadUsuario }).usuario = payload;
    next();
  } catch {
    res.status(401).json({ mensaje: 'Token inválido o expirado.' });
  }
}