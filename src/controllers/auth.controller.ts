// backend/src/controllers/auth.controller.ts
import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { RowDataPacket } from 'mysql2';
import { pool } from '../config/db';

interface FilaUsuario extends RowDataPacket {
  id: number;
  usuario: string;
  clave_hash: string;
  nombre: string;
  rol: 'cliente' | 'admin';
}

export async function login(req: Request, res: Response): Promise<void> {
  const { usuario, clave } = req.body;

  if (!usuario || !clave) {
    res.status(400).json({ mensaje: 'Usuario y clave son obligatorios.' });
    return;
  }

  const [filas] = await pool.query<FilaUsuario[]>(
    'SELECT id, usuario, clave_hash, nombre, rol FROM usuarios WHERE usuario = ?',
    [usuario]
  );
  const encontrado = filas[0];

  // Comparamos siempre contra un hash (aunque no exista el usuario) para no filtrar
  // por tiempo de respuesta si el usuario existe o no.
  const claveValida = encontrado
    ? await bcrypt.compare(clave, encontrado.clave_hash)
    : await bcrypt.compare(clave, '$2a$10$invalidoinvalidoinvalidoinvalidoinvalidoinvalido');

  if (!encontrado || !claveValida) {
    res.status(401).json({ mensaje: 'Usuario o contraseña incorrectos.' });
    return;
  }

  const payload = { usuario: encontrado.usuario, rol: encontrado.rol };
  const token = jwt.sign(payload, process.env.JWT_SECRET as string, {
    expiresIn: process.env.JWT_EXPIRES_IN as string ?? '8h'
  } as jwt.SignOptions);

  res.json({
    token,
    usuario: { usuario: encontrado.usuario, nombre: encontrado.nombre, rol: encontrado.rol }
  });
}