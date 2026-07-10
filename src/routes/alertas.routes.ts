import { Router, Request, Response } from 'express';
import { RowDataPacket } from 'mysql2';
import { pool } from '../config/db';

// 1. Creamos el router de Express
export const alertasRouter = Router();

// 2. Definimos la función controladora (la que ya tenías)
export async function obtenerTodas(_req: Request, res: Response): Promise<void> {
  try {
    const [filas] = await pool.query<RowDataPacket[]>('SELECT * FROM alertas ORDER BY fecha DESC');
    res.json(filas);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener alertas' });
  }
}

// 3. Asociamos la función a la ruta GET "/"
alertasRouter.get('/', obtenerTodas);