import { Request, Response } from 'express';
import { RowDataPacket } from 'mysql2';
import { pool } from '../config/db';

export async function obtenerTodas(_req: Request, res: Response): Promise<void> {
  const [filas] = await pool.query<RowDataPacket[]>('SELECT * FROM incidencias');
  res.json(filas);
}

export async function crear(req: Request, res: Response): Promise<void> {
  const { despachoRelacionado, tipo, descripcion } = req.body;

  const [ultimo] = await pool.query<RowDataPacket[]>(
    "SELECT codigo FROM incidencias ORDER BY codigo DESC LIMIT 1"
  );
  const siguiente = ultimo[0]
    ? Number(ultimo[0].codigo.split('-')[1]) + 1
    : 1;
  const codigo = `INC-${String(siguiente).padStart(3, '0')}`;

  await pool.query(
    'INSERT INTO incidencias (codigo, despacho_relacionado, tipo, descripcion, estado) VALUES (?, ?, ?, ?, ?)',
    [codigo, despachoRelacionado, tipo, descripcion, 'Abierta']
  );
  res.status(201).json({ codigo, despachoRelacionado, tipo, descripcion, estado: 'Abierta' });
}

export async function actualizar(req: Request, res: Response): Promise<void> {
  const { codigo } = req.params;
  const { estado } = req.body;
  await pool.query('UPDATE incidencias SET estado = ? WHERE codigo = ?', [estado, codigo]);
  res.json({ codigo, estado });
}