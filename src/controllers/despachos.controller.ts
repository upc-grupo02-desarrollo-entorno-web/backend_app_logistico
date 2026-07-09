import { Request, Response } from 'express';
import { RowDataPacket } from 'mysql2';
import { pool } from '../config/db';

export async function obtenerTodos(_req: Request, res: Response): Promise<void> {
  const [filas] = await pool.query<RowDataPacket[]>('SELECT * FROM despachos');
  res.json(filas);
}

export async function obtenerActivos(_req: Request, res: Response): Promise<void> {
  const [filas] = await pool.query<RowDataPacket[]>(
    "SELECT * FROM despachos WHERE estado <> 'Entregado'"
  );
  res.json(filas);
}

export async function crear(req: Request, res: Response): Promise<void> {
  const { codigo, ruta, estado } = req.body;
  await pool.query(
    'INSERT INTO despachos (codigo, ruta, estado) VALUES (?, ?, ?)',
    [codigo, ruta, estado]
  );
  res.status(201).json({ codigo, ruta, estado });
}

export async function actualizar(req: Request, res: Response): Promise<void> {
  const { codigo: codigoParam } = req.params;
  const { codigo, ruta, estado } = req.body;
  await pool.query(
    'UPDATE despachos SET codigo = ?, ruta = ?, estado = ? WHERE codigo = ?',
    [codigo, ruta, estado, codigoParam]
  );
  res.json({ codigo, ruta, estado });
}

export async function eliminar(req: Request, res: Response): Promise<void> {
  const { codigo } = req.params;
  await pool.query('DELETE FROM despachos WHERE codigo = ?', [codigo]);
  res.status(204).send();
}