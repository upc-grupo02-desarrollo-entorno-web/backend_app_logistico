import { Request, Response } from 'express';
import { RowDataPacket } from 'mysql2';
import { pool } from '../config/db';

export async function obtenerTodos(_req: Request, res: Response): Promise<void> {
  const [filas] = await pool.query<RowDataPacket[]>('SELECT * FROM contenedores');
  res.json(filas);
}

export async function crear(req: Request, res: Response): Promise<void> {
  const { codigo, tipo, estado, ubicacion } = req.body;
  await pool.query(
    'INSERT INTO contenedores (codigo, tipo, estado, ubicacion) VALUES (?, ?, ?, ?)',
    [codigo, tipo, estado, ubicacion]
  );
  res.status(201).json({ codigo, tipo, estado, ubicacion });
}

export async function actualizar(req: Request, res: Response): Promise<void> {
  const { codigo: codigoParam } = req.params;
  const { codigo, tipo, estado, ubicacion } = req.body;
  await pool.query(
    'UPDATE contenedores SET codigo = ?, tipo = ?, estado = ?, ubicacion = ? WHERE codigo = ?',
    [codigo, tipo, estado, ubicacion, codigoParam]
  );
  res.json({ codigo, tipo, estado, ubicacion });
}

export async function eliminar(req: Request, res: Response): Promise<void> {
  const { codigo } = req.params;
  await pool.query('DELETE FROM contenedores WHERE codigo = ?', [codigo]);
  res.status(204).send();
}