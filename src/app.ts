// backend/src/app.ts
import express, { NextFunction, Request, Response } from 'express';
import cors from 'cors';
import { authRouter } from './routes/auth.routes';
import { despachosRouter } from './routes/despachos.routes';

export const app = express();

app.use(cors());          // permite que Angular (otro origen/puerto) llame a esta API
app.use(express.json());  // parsea el body de las peticiones como JSON

// Ruta pública para comprobar que el servidor está vivo sin tocar la base de datos
app.get('/api/health', (_req, res) => {
  res.json({ estado: 'ok' });
});

app.use('/api/auth', authRouter);
app.use('/api/despachos', despachosRouter);

// Middleware de errores: Express lo reconoce porque declara 4 parámetros.
// Cualquier error pasado a next(err) —incluidos los de MySQL— termina aquí en vez de colgar la petición.
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  res.status(500).json({ mensaje: 'Error interno del servidor.' });
});