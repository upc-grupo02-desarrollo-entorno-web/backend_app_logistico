import { Request, Response } from 'express';
import { RowDataPacket } from 'mysql2';
import { pool } from '../config/db';

export async function obtenerTodas(_req: Request, res: Response): Promise<void> {
  const [filas] = await pool.query<RowDataPacket[]>('SELECT * FROM alertas ORDER BY fecha DESC');
  res.json(filas);
}