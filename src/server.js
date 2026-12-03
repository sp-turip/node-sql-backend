import http from 'node:http';
import { env } from './config/env.js';
import { pool } from './bd/pool.js';

const server = http.createServer(async (req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method === 'GET' && req.url === '/health') {
    try {
      await pool.query('SELECT 1');
      res.writeHead(200);
      res.end(JSON.stringify({ status: 'ok', database: 'connected' }));
    } catch (error) {
      console.error('Error al consultar MySQL:', error);
      res.writeHead(500);
      res.end(
        JSON.stringify({
          status: 'error',
          message: 'Error interno del servidor',
        })
      );
    }
    return;
  }

  res.writeHead(404);
  res.end(JSON.stringify({ message: 'Ruta no encontrada' }));
});

server.listen(env.port, () => {
  console.log(`Servidor corriendo en http://localhost:${env.port}`);
});