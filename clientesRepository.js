import { connection } from './connection.js';

export async function listarClientes() {
  const [registros] = await connection.query('SELECT * FROM clientes');
  return registros;
}

export async function inserirCliente(cliente) {
  const comando = `INSERT INTO clientes (nome) VALUES (?)`;
  const [info] = await connection.query(comando, [cliente.nome]);
  return info.insertId;
}
